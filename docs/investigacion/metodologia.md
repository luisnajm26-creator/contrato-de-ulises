# Metodología de trabajo

> **Estado:** 🟡 Borrador — varios conceptos son nuevos; están explicados en el [glosario](../glosario.md).

La tesis combina tres cosas: **investigar** (¿funciona el contrato?), **construir software** (la app y el servidor) y **entrenar un modelo** (la red neuronal). Cada una tiene su propia metodología, y las tres encajan en un marco general.

---

## 1. Marco general: Design Science Research (DSR)

La metodología habitual en tesis de computación que **construyen un artefacto y lo evalúan**. Se usa el proceso de Peffers et al. (2007), con 6 actividades:

| Actividad DSR | En este proyecto | Entregable |
|---|---|---|
| 1. Identificar el problema | Literatura + **encuesta exploratoria** + entrevistas | Planteamiento del problema con datos propios |
| 2. Definir los objetivos de la solución | Requisitos derivados de la encuesta y de los principios de diseño | Lista de requisitos (v1 y v2) |
| 3. Diseñar y desarrollar | App recolectora (v1) → app con contrato (v2) + servidor | Código, esquema de datos |
| 4. Demostrar | Piloto técnico y piloto de diseño | Bitácora del piloto, ajustes |
| 5. Evaluar | Estudio formal + evaluación del modelo | Resultados estadísticos y del modelo |
| 6. Comunicar | Tesis, artículo, código abierto | Documento de tesis |

DSR es **iterativo**: lo que se aprende al demostrar o evaluar regresa a la actividad 2 o 3. Ese ir y venir se documenta, porque también es un resultado.

**Para la tesis:** este marco va en el capítulo de metodología y le da estructura a todo lo demás.

---

## 2. Diseño de la experiencia: Diseño Centrado en el Usuario (DCU)

Basado en la norma **ISO 9241-210**. El usuario participa en cada ciclo:

1. **Entender el contexto:** encuesta + 5–8 entrevistas con posibles usuarios + 1–2 con psicólogos.
2. **Especificar requisitos:** qué necesita el usuario (no lo que creemos que necesita).
3. **Diseñar:** bocetos en papel → prototipo navegable (Figma o la propia app en React).
4. **Evaluar con usuarios:** prueba de 3–5 personas por versión ("piensa en voz alta" mientras usan la app) y escala SUS.

---

## 3. Datos y modelo: CRISP-DM

El estándar para proyectos de minería de datos y aprendizaje automático. Sus 6 fases:

| Fase CRISP-DM | En este proyecto |
|---|---|
| 1. Entender el problema | Elegir las predicciones: a) sesión > 45 min, b) ruptura del horario nocturno |
| 2. Entender los datos | Explorar los datos del piloto y de los datasets públicos (LSApp, StudentLife) |
| 3. Preparar los datos | Reconstruir sesiones desde los segmentos, excluir huecos sin latido, crear variables |
| 4. Modelar | Base simple (regresión logística, XGBoost) y luego GRU/LSTM |
| 5. Evaluar | *Leave-one-user-out*; comparar contra la base simple; análisis de sensibilidad (umbral de sesión) |
| 6. Desplegar | Sugerencias en la app (v2 o trabajo futuro) |

**Ojo:** la etiqueta b) ("¿romperá el horario esta noche?") **necesita que exista un horario de bloqueo**, así que solo se puede entrenar con datos de la v2. La etiqueta a) y "¿abrirá redes en la próxima hora?" sí se pueden entrenar con los datos de la v1.

---

## 4. Desarrollo del software: Kanban personal con iteraciones

Scrum está pensado para equipos. Para una sola persona funciona mejor un **Kanban** sencillo con **iteraciones de 2 semanas**:

- **Tablero:** Pendiente → En curso (máximo 2 a la vez) → En prueba → Hecho. Puede ser GitHub Projects, gratis y junto al código.
- **Cada iteración termina con algo que se pueda probar en el teléfono** (un APK), aunque sea pequeño.
- **Al cerrar cada iteración, 15 minutos de revisión:** qué salió, qué no y qué cambia en la siguiente. Se anota en la bitácora.
- **Git desde el día 1:** repositorio en GitHub, commits en español, una rama por función, etiquetas por versión (`v0.1.0`, `v0.2.0`).
- **Listas de pruebas** en `docs/pruebas/` por versión, como en Mitzi.

### Versiones planeadas

| Versión | Qué es | Para qué sirve |
|---|---|---|
| **v0.1 — Recolectora** | Solo registra: segmentos, pantalla, desbloqueos, latido, preguntas de ánimo por muestreo, consentimiento, sincronización con el servidor. **No bloquea nada.** | Probar que el servicio sobrevive en Huawei, medir batería, juntar datos de línea base para el modelo |
| **v0.2 — Contrato** | Contrato, niveles, fricción (escalonada y estática), emergencia, testigo, renegociación | Piloto de diseño y estudio formal |
| **v0.3+** | Ajustes del piloto; sugerencias del modelo si da tiempo | Estudio formal y trabajo futuro |

La v0.1 corresponde exactamente a la fase de **línea base** del estudio formal: la misma app sirve para las dos cosas.

---

## 5. Documentación y trazabilidad

Para que al escribir la tesis no haya que reconstruir de memoria por qué se decidió cada cosa:

- **`docs/decisiones.md`** — bitácora de decisiones, una entrada por decisión: fecha, decisión, alternativas consideradas y por qué. Ej.: "2026-11-27: los parámetros de análisis no se cambian por fases; se guardan segmentos crudos."
- **`bitacora/`** — un archivo por mes con lo que se hizo cada día, un resumen por semana y uno por mes. Sirve para el cronograma real de la tesis y para las reuniones con el asesor.
- **`ROADMAP.md`** — la hoja de ruta: fases, metas y pasos con casillas. De ahí sale la barra de progreso.
- **`Ideas.md`** — ideas sueltas, sin compromiso.
- **Versionar el esquema de datos:** cada cambio de tablas sube un número de versión del esquema, y cada registro sabe con qué versión de la app se generó (`participante.version_app`).

---

## 6. Cómo se conectan

```
                 Design Science Research (marco general)
  ┌────────────────────────────────────────────────────────────────┐
  │ 1 Problema ─▶ 2 Objetivos ─▶ 3 Desarrollo ─▶ 4 Demostración ─▶ 5 Evaluación ─▶ 6 Comunicación
  │   encuesta      requisitos      Kanban +        piloto            estudio          tesis
  │   entrevistas   (DCU)           v0.1 / v0.2     (DCU)             formal +         artículo
  │                                                                   CRISP-DM
  │        ▲                                            │
  │        └──────────── lo aprendido regresa ──────────┘
  └────────────────────────────────────────────────────────────────┘
```

---

## 7. Referencias de metodología

- Peffers, K., Tuunanen, T., Rothenberger, M. A., & Chatterjee, S. (2007). A Design Science Research Methodology for Information Systems Research. *Journal of Management Information Systems*, 24(3).
- Hevner, A. R., March, S. T., Park, J., & Ram, S. (2004). Design Science in Information Systems Research. *MIS Quarterly*, 28(1).
- ISO 9241-210:2019. Ergonomía de la interacción humano-sistema — Diseño centrado en el ser humano para sistemas interactivos.
- Chapman, P. et al. (2000). *CRISP-DM 1.0: Step-by-step data mining guide*.
- Brooke, J. (1996). SUS: A "quick and dirty" usability scale.
