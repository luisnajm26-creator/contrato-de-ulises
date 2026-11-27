# Esquema de datos — versión 1

> **Estado:** 🟡 Borrador — es de las partes más técnicas; se revisará con calma en la Fase 4, antes de programar.

Base de datos **SQLite nativa** en el teléfono (con Room), escrita por el servicio de accesibilidad aunque la app esté cerrada. Una copia seudonimizada se sube al servidor para el estudio (con consentimiento).

Regla de oro: se guarda **cuándo y cuánto, nunca el contenido**.

---

## 1. Reglas base (deciden cómo se interpreta todo lo demás)

### 1.1 Tiempo

- Cada instante se guarda como `*_utc`: milisegundos desde 1970 en UTC (`System.currentTimeMillis()`).
- Junto a cada instante va `tz_min`: el desfase de la zona horaria en minutos (México centro: `-360`).
- **Por qué:** para analizar los desvelos importa la hora *local*. Si alguien viaja o cambia la hora del teléfono, el UTC solo no basta, y la hora local sola es ambigua.

### 1.2 Día lógico (empieza a las 05:00, no a las 00:00)

- `dia_logico` = fecha local restándole 5 horas. Una sesión a la 1:30 am del sábado cuenta para el **viernes**.
- **Por qué:** si el día empezara a medianoche, el límite diario se reiniciaría a las 00:00 y el usuario recibiría **una hora nueva de redes justo en plena desvelada**. Sería un hueco en el contrato.
- La hora de corte (05:00) se guarda en el contrato para poder ajustarla.
- Todo lo "diario" usa el día lógico: el límite, el número de intento de fricción, la racha y la asignación aleatoria.

### 1.3 Qué es una sesión

- Una **sesión** es el tiempo continuo de una app en primer plano.
- Termina cuando pasa otra app al frente, se apaga la pantalla o se bloquea la app.
- **Regla de unión:** si el usuario vuelve a la misma app en menos de **30 s** (ej. contestó una notificación), se continúa la misma sesión.
- **Por qué importa:** la etiqueta "sesión > 45 min" del modelo depende de esta regla.
- **Solución:** se guardan los **segmentos crudos** de primer plano (`segmento_primer_plano`), sin unir. La app usa 30 s en vivo para sus límites, pero en el análisis se pueden reconstruir las sesiones con **cualquier** umbral (10, 30, 60, 120 s) y comparar los resultados (análisis de sensibilidad). Así no hace falta probar umbrales distintos con los usuarios.

### 1.4 "Sin datos" no es lo mismo que "sin uso"

- Si Huawei mata el servicio durante 3 horas, en esas horas **no hay sesiones**, pero eso no significa que el usuario no usó el teléfono.
- Por eso existen las tablas `latido` y `evento_sistema`: permiten marcar los huecos como **datos faltantes** y no como cero uso.
- Sin esto, el análisis concluiría que la app "funcionó" justo cuando dejó de funcionar.

### 1.5 Privacidad de los nombres de apps

- El nombre del paquete (`com.zhiliaoapp.musically`) puede revelar cosas sensibles (apps de citas, de salud, de religión).
- Al servidor solo se sube el paquete si la app está en un **catálogo público** (redes, video, juegos y mensajería conocidos). El resto se sube como su **categoría** (`ApplicationInfo.category`, que funciona sin Google) y un hash con sal por participante.
- En el teléfono sí se guarda el paquete completo, para que el propio usuario vea sus reportes.

### 1.6 Dos tipos de parámetros: de análisis y de intervención

| Tipo | Ejemplos | ¿Cambia lo que vive el usuario? | Cómo probar varios valores |
|---|---|---|---|
| **De análisis** | Umbral de unión de sesiones · horas sin latido para sospechar desinstalación | No | **Después**, con los datos crudos. Gratis y sin riesgo |
| **De intervención** | Frecuencia de preguntas de ánimo · tipo de fricción · tiempos de espera | Sí | Con usuarios: en el piloto, o sorteando por día (como la fricción) |

Regla: **nunca cambiar un parámetro por fases del estudio.** Si el valor cambia en la semana 3, cualquier diferencia podría deberse al parámetro, al cansancio, a la novedad o a la temporada de exámenes, y no hay forma de separarlas. Además, el modelo vería que los datos "cambian de forma" a mitad del estudio, lo que lo confunde en vez de reforzarlo.

---

## 2. Tablas

Convenciones: `id` autoincremental local; booleanos como `INTEGER` 0/1; textos con valores fijos documentados.

### 2.1 Configuración y contrato

```sql
-- Una sola fila: quién es y en qué fase está
CREATE TABLE participante (
  id_seudonimo     TEXT PRIMARY KEY,   -- UUID generado al instalar; nunca nombre ni correo
  creado_utc       INTEGER NOT NULL,
  fase             TEXT NOT NULL,      -- 'piloto' | 'linea_base' | 'contrato' | 'terminado'
  fase_desde_utc   INTEGER NOT NULL,
  consentimiento_utc INTEGER,          -- null = no se sube nada al servidor
  marca            TEXT,               -- 'HUAWEI', 'samsung'...
  modelo           TEXT,
  version_android  INTEGER,
  version_app      TEXT NOT NULL
);

-- Cada renegociación crea una versión nueva; nunca se edita una vieja
CREATE TABLE contrato (
  id               INTEGER PRIMARY KEY,
  version          INTEGER NOT NULL,
  creado_utc       INTEGER NOT NULL,
  vigente_desde_utc INTEGER NOT NULL,  -- aflojar: +24 h; endurecer: inmediato
  vigente_hasta_utc INTEGER,           -- null = vigente
  motivo           TEXT NOT NULL,      -- 'inicial' | 'renegociacion' | 'cambio_nivel'
  nivel            INTEGER NOT NULL,   -- 1 Mástil · 2 Remo · 3 Vela · 4 Puerto
  corte_dia_min    INTEGER NOT NULL DEFAULT 300,  -- 05:00 en minutos desde medianoche
  hora_fria_dia    INTEGER,            -- 0 = domingo
  hora_fria_min    INTEGER,
  prorrogas_max_dia INTEGER NOT NULL,
  testigo_activo   INTEGER NOT NULL
  -- el mensaje para el yo futuro NO va aquí: se guarda como archivo local cifrado
);

CREATE TABLE regla (
  id               INTEGER PRIMARY KEY,
  contrato_id      INTEGER NOT NULL REFERENCES contrato(id),
  tipo             TEXT NOT NULL,      -- 'limite_diario' | 'horario_bloqueo'
  objetivo_tipo    TEXT NOT NULL,      -- 'paquete' | 'categoria'
  objetivo         TEXT NOT NULL,      -- 'com.instagram.android' o 'redes'
  minutos_dia      INTEGER,            -- para limite_diario
  inicio_min       INTEGER,            -- para horario_bloqueo; puede cruzar medianoche
  fin_min          INTEGER,            --   (ej. 1380 → 420 = 23:00 a 07:00)
  dias_semana      INTEGER NOT NULL DEFAULT 127  -- máscara de bits, 127 = todos
);

CREATE TABLE app_catalogo (
  paquete          TEXT PRIMARY KEY,
  categoria_android INTEGER,           -- ApplicationInfo.category (-1 = sin definir)
  categoria_propia TEXT,               -- 'redes' | 'video' | 'juegos' | 'mensajeria' | 'escuela' | 'otra'
  esencial         INTEGER NOT NULL DEFAULT 0,  -- 1 = nunca se bloquea (llamadas, mapas...)
  publica          INTEGER NOT NULL DEFAULT 0   -- 1 = su nombre puede subirse al servidor
);
```

### 2.2 Uso del teléfono

```sql
-- Dato crudo: cada vez que una app pasa al frente y deja de estarlo, sin unir nada
CREATE TABLE segmento_primer_plano (
  id               INTEGER PRIMARY KEY,
  paquete          TEXT NOT NULL,
  inicio_utc       INTEGER NOT NULL,
  fin_utc          INTEGER,
  tz_min           INTEGER NOT NULL,
  fin_por          TEXT                -- 'otra_app' | 'pantalla_apagada' | 'bloqueo' | 'servicio_detenido'
);
CREATE INDEX ix_segmento_inicio ON segmento_primer_plano(inicio_utc);

-- Derivada en vivo con la regla de 30 s; la usa la app para límites y reportes
CREATE TABLE sesion_app (
  id               INTEGER PRIMARY KEY,
  paquete          TEXT NOT NULL,
  inicio_utc       INTEGER NOT NULL,
  fin_utc          INTEGER,            -- null mientras sigue abierta
  tz_min           INTEGER NOT NULL,
  dia_logico       TEXT NOT NULL,      -- 'AAAA-MM-DD'
  duracion_ms      INTEGER,
  contrato_id      INTEGER REFERENCES contrato(id),  -- reglas vigentes al iniciar
  nivel            INTEGER,
  fin_por          TEXT,               -- 'otra_app' | 'pantalla_apagada' | 'bloqueo' | 'servicio_detenido'
  regla_union_s    INTEGER NOT NULL DEFAULT 30
);
CREATE INDEX ix_sesion_dia ON sesion_app(dia_logico, paquete);

CREATE TABLE evento_pantalla (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  tz_min           INTEGER NOT NULL,
  tipo             TEXT NOT NULL       -- 'encendida' | 'apagada' | 'desbloqueo'
);
```

### 2.3 Contrato en acción

```sql
-- Sorteo del sub-estudio: se guarda ANTES de que pase nada ese día
CREATE TABLE asignacion_diaria (
  dia_logico       TEXT PRIMARY KEY,
  modo_friccion    TEXT NOT NULL,      -- 'escalonada' | 'estatica'
  sorteado_utc     INTEGER NOT NULL
);

CREATE TABLE evento_limite (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  tz_min           INTEGER NOT NULL,
  dia_logico       TEXT NOT NULL,
  sesion_id        INTEGER REFERENCES sesion_app(id),
  paquete          TEXT NOT NULL,
  regla_id         INTEGER REFERENCES regla(id),
  tipo             TEXT NOT NULL,      -- 'limite_alcanzado' | 'friccion_mostrada' | 'friccion_completada'
                                       -- | 'friccion_abandonada' | 'prorroga' | 'ruptura' | 'emergencia'
  modo_friccion    TEXT,               -- lo que SE MOSTRÓ ('escalonada' | 'estatica')
  paso             INTEGER,            -- 1 a 4 en la escalonada
  pregunta_id      TEXT,               -- qué pregunta rotativa salió
  intento_dia      INTEGER,            -- 1°, 2°... intento del día lógico
  espera_ms        INTEGER,            -- cuánto tardó en completar o abandonar
  minutos_concedidos INTEGER,          -- en prórroga o emergencia
  causa_ruptura    TEXT                -- 'sin_prorrogas' | 'permiso_revocado' | 'forzar_detencion' | 'sin_latido'
);
CREATE INDEX ix_limite_dia ON evento_limite(dia_logico, tipo);

-- SOLO EN EL TELÉFONO: nunca se sube sin un consentimiento aparte
CREATE TABLE respuesta_friccion (
  evento_id        INTEGER PRIMARY KEY REFERENCES evento_limite(id),
  texto            TEXT NOT NULL
);

CREATE TABLE cambio_nivel (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  nivel_antes      INTEGER NOT NULL,
  nivel_despues    INTEGER NOT NULL,
  motivo           TEXT NOT NULL       -- 'racha' | 'rupturas' | 'renegociacion'
);
```

### 2.4 Ánimo e IA

```sql
CREATE TABLE animo (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  tz_min           INTEGER NOT NULL,
  sesion_id        INTEGER REFERENCES sesion_app(id),  -- null si es el registro diario
  momento          TEXT NOT NULL,      -- 'antes' | 'despues' | 'diario'
  motivo_pregunta  TEXT NOT NULL,      -- 'muestreo' | 'sesion_larga' | 'diario'
  valor            INTEGER,            -- 1 a 5; null = el usuario la saltó
  respondida       INTEGER NOT NULL    -- también se registran las saltadas (miden fatiga)
);

CREATE TABLE sugerencia (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  tipo             TEXT NOT NULL,      -- 'adelantar_bloqueo' | 'pausa' ...
  origen           TEXT NOT NULL,      -- 'regla' | 'modelo'
  modelo_version   TEXT,
  probabilidad     REAL,
  respuesta        TEXT,               -- 'aceptada' | 'rechazada' | 'ignorada'
  respuesta_utc    INTEGER
);
```

### 2.5 Salud de la app (para separar "sin uso" de "sin datos")

```sql
-- Cada 15 min (WorkManager); en Huawei puede retrasarse, y eso también es dato
CREATE TABLE latido (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  bateria_pct      INTEGER,
  cargando         INTEGER,
  permiso_accesibilidad INTEGER NOT NULL,
  permiso_uso      INTEGER NOT NULL,
  servicio_vivo    INTEGER NOT NULL,
  memoria_kb       INTEGER
);

CREATE TABLE evento_sistema (
  id               INTEGER PRIMARY KEY,
  ts_utc           INTEGER NOT NULL,
  tipo             TEXT NOT NULL,      -- 'servicio_iniciado' | 'servicio_detenido' | 'permiso_revocado'
                                       -- | 'telefono_reiniciado' | 'app_actualizada' | 'hora_cambiada'
  detalle          TEXT
);

-- Hasta dónde se subió cada tabla
CREATE TABLE sync_cursor (
  tabla            TEXT PRIMARY KEY,
  ultimo_id        INTEGER NOT NULL DEFAULT 0
);
```

---

## 3. Qué se sube al servidor y qué no

| Dato | ¿Al servidor? |
|---|---|
| Sesiones, eventos de pantalla y de límite, ánimo, niveles, sugerencias, latidos | Sí, con `id_seudonimo` y solo con consentimiento |
| Paquete de apps no públicas | No: solo categoría + hash |
| `respuesta_friccion` (lo que escribe el usuario) | No, salvo un consentimiento aparte |
| Mensaje para el yo futuro | Nunca |
| Datos del testigo | Viven **solo en el servidor de avisos**, en una tabla aparte que **no se exporta** al dataset de investigación |

Tabla del servidor de avisos (no está en el teléfono):

```sql
CREATE TABLE testigo (
  participante_id  TEXT NOT NULL,
  canal            TEXT NOT NULL,      -- 'correo' | 'telegram'
  contacto_cifrado TEXT NOT NULL,
  consentimiento_utc INTEGER NOT NULL,
  activo           INTEGER NOT NULL
);
```

El servidor avisa al testigo cuando llega un evento `ruptura`, o cuando un participante pasa **X horas sin latido** (posible desinstalación).

---

## 4. Cómo salen las etiquetas del modelo

**a) ¿Esta sesión durará más de 45 min?**
- Etiqueta: `sesion_app.duracion_ms > 45 min`.
- Variables (solo lo conocido **al iniciar** la sesión): hora local, día de la semana, app, minutos acumulados del día lógico, desbloqueos en la última hora, duración de la sesión anterior, nivel, último ánimo registrado.
- Cuidado con la **fuga de información**: nada que ocurra después de `inicio_utc` puede entrar como variable.

**b) ¿Esta noche romperá el límite de horario?**
- Etiqueta: hubo `prorroga` o `ruptura` en un `horario_bloqueo` durante esa noche del día lógico.
- Variables hasta las 21:00: uso acumulado, desbloqueos de la tarde, día de la semana, rupturas de los últimos 7 días, ánimo del día.
- Los días con huecos de latido en la noche se **excluyen** (sección 1.4).

---

## 5. Volumen esperado

Unos 500–900 registros por participante al día (segmentos + sesiones + pantalla + latidos). Con 30 participantes durante 60 días son menos de un millón de filas: SQLite lo maneja sin problema, y en el teléfono ocupa unos pocos MB.

---

## 6. Decisiones abiertas

- [x] **Regla de unión de sesiones:** 30 s en vivo; otros umbrales se prueban después con los segmentos crudos (sección 1.6).
- [ ] **Frecuencia del ánimo:** probar 2–3 opciones en el piloto (ej. 1 de cada 3, 1 de cada 6 sesiones) midiendo cuántas se saltan. Fijar una para el estudio formal. Si se quiere comparar ahí, sortear por día, nunca por fases.
- [ ] **Horas sin latido = posible desinstalación:** el servidor calcula en "modo sombra" las alertas con 2, 4, 8 y 12 h, pero solo envía la más conservadora. Con los datos del piloto se elige el umbral con menos falsas alarmas.
- [x] **Servidor:** laptop propia con Linux (ver [servidor.md](servidor.md)).
