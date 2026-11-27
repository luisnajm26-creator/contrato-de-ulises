# Contrato de Ulises

Proyecto de tesis (Licenciatura en Ciencias Computacionales, UAEH): una app que ayuda a equilibrar el uso del celular mediante un **contrato voluntario** que el usuario escribe con la cabeza fría (niveles, fricción escalonada, testigo). Repositorio público, licencia MIT, hecho con ayuda de Claude.

Este archivo es el mapa para retomar el proyecto en cualquier sesión, porque el contexto de las conversaciones se pierde.

## Al empezar cada sesión

1. Leer [ROADMAP.md](ROADMAP.md): en qué fase y meta va el proyecto y cuál es el siguiente paso.
2. Leer el último día de la [bitácora](bitacora/) (archivo del mes más reciente).
3. Si hace falta, [docs/decisiones.md](docs/decisiones.md) para saber por qué se decidió algo.
4. No releer todo: los documentos de `docs/` se abren solo cuando la meta actual los necesita.

## Ritmo y forma de trabajar (lo más importante)

- **Despacio. Una meta a la vez.** El autor se agobió cuando se juntaron muchas ideas y conceptos en pocas sesiones. No adelantar fases ni proponer muchas cosas de golpe.
- **Explicar antes de avanzar.** Cada concepto nuevo se explica en palabras simples, con un ejemplo, y se agrega al [glosario](docs/glosario.md). Preguntar si quedó claro.
- **Ideas nuevas al archivo, no al chat.** Si se me ocurre algo que no es para la meta actual, lo anoto en la sección de Claude de [Ideas.md](Ideas.md) y lo menciono en una línea.
- **El autor aprueba.** Un documento pasa de 🟡 Borrador a 🟢 Revisado solo cuando el autor lo dice. No marcar pasos de "revisar y aprobar" por mi cuenta.
- **Revisiones:** cuando el autor dice que leyó algo, anotar su opinión en [docs/revisiones.md](docs/revisiones.md) y marcar el paso. Si después cambio ese documento, **reabrir el paso** (`[ ]` + *reabierto AAAA-MM-DD: motivo*) para que lo vuelva a leer.
- **Ética en todo:** cualquier cambio de diseño se contrasta con [docs/etica.md](docs/etica.md). Postura: no satanizar, solo hábitos, y honestidad sobre la libertad (la app **sí** limita; la libertad la cede el usuario).
- **Español siempre:** respuestas, documentos, comentarios del código y commits.
- **Las fases lejanas se detallan al llegar a ellas**, no antes.

## Al terminar cada sesión

1. Escribir la entrada del día en `bitacora/AAAA-MM.md` (plantilla en [bitacora/README.md](bitacora/README.md)). Al cerrar una semana, su resumen; al cerrar un mes, el resumen del mes.
2. Marcar en [ROADMAP.md](ROADMAP.md) los pasos terminados (`[x]`, con fecha).
3. Ejecutar `node scripts/progreso.mjs` para actualizar la barra de progreso del README y del ROADMAP.
4. Anotar cualquier decisión nueva en [docs/decisiones.md](docs/decisiones.md) (arriba la más reciente).
5. Commit en español con la línea `Co-Authored-By` de Claude, y push **solo si el autor lo pide**.

## Estructura

```
README.md          portada: explica la tesis + barra de progreso
ROADMAP.md         fases → metas → pasos con casillas (fuente del progreso)
CLAUDE.md          este archivo
Ideas.md           ideas sueltas (sección de Claude y sección del autor)
bitacora/          un archivo por mes: días, resúmenes semanales y mensuales
docs/
  README.md        índice de documentos con su estado
  glosario.md      conceptos en palabras simples
  etica.md         postura ética (documento vivo, nunca se da por terminado)
  decisiones.md    bitácora de decisiones
  revisiones.md    qué leyó el autor y qué opinó
  investigacion/   planteamiento, metodología, encuesta, estudio, lecturas
  diseno/          cómo funciona el contrato
  tecnico/         arquitectura, esquema de datos, servidor, IA
scripts/
  progreso.mjs     calcula el avance desde ROADMAP.md
```

## Reglas del repositorio

- **Público:** nunca subir datos de participantes, respuestas de la encuesta, ni detalles personales de familiares o casos cercanos (se habla de "un caso cercano", sin nombre, edad ni parentesco). La carpeta `datos/` está ignorada por git.
- **Autor de los commits:** `luisnajm26-creator` con su correo noreply de GitHub. Nunca su correo personal.
- **Diagramas en Mermaid** dentro de los documentos (GitHub los dibuja solos).
- **Estado en cada documento** con una línea al inicio: 🟡 Borrador · 🟢 Revisado · 🔵 Vivo.
- **Cuando haya código:** seguir la forma de trabajar de Mitzi (`C:\Users\Luis\Documents\Mitzi`, skill `apps-multiplataforma`): React + TypeScript + Vite + Capacitor, teléfonos Huawei sin Google, listas de pruebas en `docs/pruebas/`.
