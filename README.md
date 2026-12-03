<div align="center">

# ⛵ Contrato de Ulises

**Una app para mejorar tus hábitos con el celular:<br/>tú decides, con la cabeza fría, qué libertad le cedes.**

Proyecto de tesis · Licenciatura en Ciencias Computacionales · UAEH

[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-6c8ebf?style=flat-square)](LICENSE)
![Estado](https://img.shields.io/badge/estado-fase_0%3A_orden_y_base-e0a84f?style=flat-square)
![Código abierto](https://img.shields.io/badge/c%C3%B3digo-abierto-5a9e6f?style=flat-square)

</div>

---

## 📊 Progreso del proyecto

<!-- progreso:inicio -->
**Avance total: 11 %** — 8 de 76 pasos

🟩🟩⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ **11 %**

- 📍 **Estás en:** Fase 0 — Orden y base
- 🎯 **Meta actual:** Meta 0.1 · Repositorio en orden
- 👣 **Siguiente paso:** Releer las secciones nuevas de la portada: "Lo que esta app es, y lo que no es" y "Ética"

| Fase | Avance | |
|---|---|---|
| Fase 0 — Orden y base | 🟩🟩🟩🟩⬜⬜⬜⬜⬜⬜ 37 % (7/19) | 📍 |
| Fase 1 — Fundamentos de la investigación | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/22) |  |
| Fase 2 — Escuchar a las personas | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/12) |  |
| Fase 3 — Diseño | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/4) |  |
| Fase 4 — App recolectora (v0.1) | 🟩🟩⬜⬜⬜⬜⬜⬜⬜⬜ 17 % (1/6) |  |
| Fase 5 — Contrato (v0.2) y piloto | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/4) |  |
| Fase 6 — Estudio formal | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/4) |  |
| Fase 7 — Análisis y modelo | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/2) |  |
| Fase 8 — Escritura y defensa | ⬜⬜⬜⬜⬜⬜⬜⬜⬜⬜ 0 % (0/3) |  |

<sub>Calculado con `node scripts/progreso.mjs` a partir de [ROADMAP.md](ROADMAP.md).</sub>
<!-- progreso:fin -->

Plan completo con todas las metas y pasos: **[ROADMAP.md](ROADMAP.md)** · Qué se ha hecho día a día: **[bitácora](bitacora/)**

---

## 🧭 ¿De qué trata esta tesis?

### El problema

Mucha gente nota que algunas apps le hacen daño, aunque tenga una salud mental aceptable:

- Entra "un momento" a TikTok o Instagram y sale una hora después.
- Ve contenido que le altera (violencia, tragedias, peleas, comparaciones) y se queda con enojo, tristeza o ansiedad.
- Se desvela con el celular y al día siguiente lo paga: duerme mal, rinde menos, se mueve menos.

Ya existen herramientas para poner límites (Bienestar Digital, Tiempo en Pantalla, el límite de TikTok…), pero casi todas fallan por lo mismo: **saltárselas es demasiado fácil**. Un "¿estás seguro?" se vuelve costumbre y se pulsa sin leer. Y las plataformas no tienen interés en que esos límites funcionen: viven de tu atención.

### La idea

En la Odisea, Ulises quería escuchar el canto de las sirenas sin lanzarse al mar. Así que **pidió** que lo amarraran al mástil: sabía que en el momento no iba a resistir.

Esta app funciona igual:

```mermaid
flowchart LR
    A["🧘 Con la cabeza fría<br/>escribes tu contrato:<br/>qué apps, cuánto tiempo,<br/>a qué horas"] --> B["📱 En el momento<br/>de la tentación, la app<br/>te recuerda lo que decidiste<br/>y te pone fricción"]
    B --> C["🏆 Si cumples,<br/>ganas libertad poco a poco<br/>(niveles, como en<br/>un videojuego)"]
    C -.->|"cada semana puedes<br/>renegociar tu contrato"| A
```

- **Tú escribes el contrato.** La app no te impone nada que no hayas elegido: tú decides tus límites cuando estás tranquilo.
- **Fricción en vez de candados.** Al querer saltarte tu límite, la app te pone pequeños obstáculos que crecen cada vez: una pregunta, un mensaje que tú mismo te escribiste, una espera, escribir por qué quieres entrar.
- **Niveles.** Empiezas con un contrato más estricto y ganas libertad con los días cumplidos.
- **Un testigo, no un espía.** Si quieres, una persona de confianza recibe un aviso **solo** si rompes el contrato. Nunca ve tus mensajes ni lo que usas.
- **Siempre hay una salida de emergencia.** Llamadas, mapas y tareas nunca se bloquean.

### ¿Qué la hace diferente?

Ningún candado técnico aguanta si alguien quiere saltárselo: siempre se puede desinstalar la app, usar el navegador u otro teléfono. Por eso esta tesis **no** intenta bloquear mejor que el control parental. Intenta **diseñar mejor el compromiso**: que respetar tu propio límite sea más fácil que romperlo.

### Lo que esta app es, y lo que no es

- **No sataniza nada.** Las redes sociales, los videos y los juegos también conectan, informan y entretienen. El problema no es usarlos, sino usarlos en automático y en contra de lo que uno mismo quiere. Tampoco juzga a quien los usa.
- **Solo ayuda a mejorar hábitos.** No cura, no diagnostica y no resuelve problemas de salud mental. Si algo va más allá de un hábito, lo correcto es buscar ayuda profesional.
- **Sí quita libertad, y lo dice.** Mientras el contrato está vigente, la app limita lo que puedes hacer en el momento. Esa libertad no te la quita la app por su cuenta: **la cedes tú**, con la cabeza fría, por un bien que tú mismo elegiste. Y siempre puedes recuperarla: renegociando tu contrato o saliéndote de él, aunque cueste un poco.

### ¿Qué se va a investigar?

1. **¿Funciona?** ¿Un contrato voluntario, con niveles, fricción y testigo, reduce el uso problemático del celular?
2. **¿La fricción escalonada es mejor** que un simple "¿estás seguro?"?
3. **¿Se puede predecir** (con inteligencia artificial y sin ver el contenido, solo con *cuándo y cuánto* se usa el celular) si una sesión se va a alargar demasiado o si esa noche te vas a desvelar?

### ¿Cómo se va a hacer?

```mermaid
flowchart LR
    F0["0 · Orden<br/>y base"] --> F1["1 · Fundamentos<br/>(asesor, lecturas,<br/>protocolo)"]
    F1 --> F2["2 · Escuchar<br/>a las personas<br/>(encuesta,<br/>entrevistas)"]
    F2 --> F3["3 · Diseño"]
    F3 --> F4["4 · App<br/>recolectora<br/>(solo registra)"]
    F4 --> F5["5 · App con<br/>contrato<br/>y piloto"]
    F5 --> F6["6 · Estudio<br/>formal"]
    F6 --> F7["7 · Análisis<br/>y modelo"]
    F7 --> F8["8 · Escritura<br/>y defensa"]
```

El proyecto avanza **despacio y en orden**: una meta a la vez. El detalle de cada fase está en la [hoja de ruta](ROADMAP.md).

---

## ⚖️ Ética

Una app que limita lo que haces y registra cómo usas tu celular tiene que ganarse la confianza. Estos son sus compromisos:

- 🔒 **Privacidad:** registra **cuándo y cuánto** usas cada app, **nunca el contenido** (ni mensajes, ni videos, ni lo que escribes). Ningún dato de participantes se sube a este repositorio.
- 🗝️ **Autonomía:** solo limita lo que tú elegiste limitar, y siempre puedes renegociar o salirte.
- 🚑 **Nunca bloquea lo esencial:** llamadas, mapas, emergencias.
- 🙅 **No castiga ni avergüenza:** romper el contrato no te hace mala persona; la app no usa culpa ni trucos para retenerte.
- 👁️ **El testigo no es un espía:** solo se entera si rompes el contrato, y no puede usarse para controlar a nadie.
- 🧒 **Menores de edad:** solo en una etapa posterior, con permiso de sus padres, su propio asentimiento y aprobación ética.

El documento completo, que se irá puliendo durante todo el proyecto: **[docs/etica.md](docs/etica.md)**.

---

## 📚 Cómo moverte por este repositorio

| Si quieres… | Ve a |
|---|---|
| Ver cuánto falta y qué sigue | [ROADMAP.md](ROADMAP.md) |
| Saber qué se hizo cada día | [bitacora/](bitacora/) |
| Entender una palabra o un concepto | [docs/glosario.md](docs/glosario.md) |
| Conocer los compromisos éticos | [docs/etica.md](docs/etica.md) |
| Ver qué documentos ya revisó el autor | [docs/revisiones.md](docs/revisiones.md) |
| Ver todos los documentos y su estado | [docs/](docs/) |
| Saber por qué se decidió algo | [docs/decisiones.md](docs/decisiones.md) |
| Ver o dejar ideas sueltas | [Ideas.md](Ideas.md) |

**Orden de lectura sugerido:** esta portada → [glosario](docs/glosario.md) → [planteamiento](docs/investigacion/planteamiento.md) → [cómo funciona el contrato](docs/diseno/contrato.md) → [ética](docs/etica.md) → [hoja de ruta](ROADMAP.md).

**Estado de los documentos:**
🟡 Borrador (falta que el autor lo revise) · 🟢 Revisado y aprobado · 🔵 Vivo (se actualiza siempre)

---

## 🤝 Transparencia

Este proyecto se desarrolla con ayuda de una IA (Claude, de Anthropic): el autor define la idea, toma las decisiones y revisa todo; la IA ayuda a investigar, ordenar y redactar. Cada documento indica si ya fue revisado por el autor.

## ⚠️ Aviso

Esta app es un proyecto de investigación, **no una herramienta clínica**: no diagnostica ni sustituye la ayuda profesional. Si necesitas hablar con alguien, en México la **Línea de la Vida** atiende gratis las 24 horas: **800 911 2000**.

## 📄 Licencia

[MIT](LICENSE): puedes usar, copiar y modificar este proyecto, citando la fuente.
