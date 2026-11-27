# Encuesta exploratoria — Uso del celular y bienestar

> **Estado:** 🟡 Borrador 1 — **pensado para universitarios; hay que adaptarlo a público general** en la Fase 2 (ver [ROADMAP](../../ROADMAP.md)). No aplicar todavía.

Cuestionario listo para pasar a **Google Forms**. Objetivo principal: reunir los datos que necesita la **versión 1 (app recolectora)** antes de programarla, además de justificar el problema en la tesis.

- **Duración objetivo:** 10–12 min. Las preguntas marcadas con ★ son esenciales; si la prueba piloto tarda más, se recortan primero las que no la tienen.
- **Público:** estudiantes universitarios mayores de 18 años.
- **Muestra objetivo:** 200 respuestas o más (margen de error de unos ±7 % al 95 % de confianza). Es una muestra por conveniencia, y eso se declara como limitación.

---

## 0. Qué decisión de la versión 1 respalda cada bloque

| Bloque | Decisión de la v1 que respalda |
|---|---|
| 3 · Tu celular | Plataforma (¿Android primero?), qué tanto pesa Huawei sin Google, si hace falta cubrir tablet o PC |
| 4 · Tu uso | Catálogo inicial de apps y categorías; uso desde el navegador (hueco del bloqueo) |
| 5 · Noche y sueño | **Hora de corte del día lógico** (05:00 propuesto); definición de "noche" para la etiqueta b) |
| 6 · Sesiones largas | **Umbral de 45 min** de la etiqueta a); momentos del día con más riesgo |
| 7 · Emociones | Qué apps priorizar en las preguntas de ánimo |
| 8 · Escala Bergen | Perfil de la muestra; comparación con otros estudios |
| 9 · Límites anteriores | Por qué fallan las herramientas actuales (diferenciación) |
| 10 · Ideas de la app | Qué funciones construir primero en la v2 y cuáles generan rechazo |
| 11 · App de investigación | **Duración del estudio, frecuencia máxima de preguntas de ánimo, permisos, incentivos y preocupaciones** |

---

## 1. Configuración del formulario en Google Forms

En **Configuración**:
- **Recopilar correos electrónicos: No.**
- **Limitar a 1 respuesta: No** (obliga a iniciar sesión, reduce la participación y da sensación de que no es anónima).
- **Presentación → Mostrar barra de progreso: Sí.**
- Vincular las respuestas a una hoja de cálculo (Respuestas → Vincular con Hojas de cálculo) para exportar a CSV y analizar en Python.

Estructura con **secciones** (botón "Agregar sección"). Las ramificaciones se configuran con "Ir a la sección según la respuesta" en las preguntas de opción múltiple.

Antes de aplicarla:
- Probarla con 3 o 4 personas, medir cuánto tardan y preguntarles qué no entendieron.
- Revisarla con el asesor y preguntar si necesita aprobación del comité de ética.
- Reemplazar la escala Bergen por su **versión validada en español** (ver bloque 8).

Tipos de pregunta usados (nombres de Google Forms): *Opción múltiple*, *Casillas de verificación*, *Desplegable*, *Escala lineal*, *Cuadrícula de opción múltiple*, *Respuesta corta*, *Párrafo*.

---

## Sección 1 — Presentación y consentimiento

**Título del formulario:** Uso del celular y bienestar en estudiantes universitarios

**Descripción:**

> Hola. Esta encuesta forma parte de una tesis de la Licenciatura en Ciencias Computacionales de la UAEH. Queremos conocer cómo usan el celular los estudiantes universitarios, cómo se sienten con ese uso y qué opinan de algunas herramientas para regularlo.
>
> - Toma unos 10 minutos.
> - Es **anónima**: no pedimos tu nombre ni tu correo.
> - Puedes dejar de responder en cualquier momento. Ninguna pregunta tiene respuestas correctas o incorrectas.
> - Los resultados se usarán solo con fines académicos y se reportarán de forma agrupada.
> - Las respuestas se guardan en Google Forms.
>
> Responsable: [Tu nombre] · Asesor/a: [Nombre] · Contacto: [correo institucional]

**P1 ★ ¿Aceptas participar en esta encuesta?** — *Opción múltiple*, obligatoria
- Sí, acepto → continuar a la sección 2
- No acepto → **Enviar formulario**

**P2 ★ ¿Tienes 18 años o más?** — *Opción múltiple*, obligatoria
- Sí → continuar
- No → **ir a la sección "Gracias"** (sección 13)

**P3 ★ ¿Eres estudiante universitario actualmente?** — *Opción múltiple*, obligatoria
- Sí, de la UAEH
- Sí, de otra universidad
- No → **ir a la sección "Gracias"**

---

## Sección 2 — Sobre ti

**P4 ★ Edad** — *Desplegable*, obligatoria
- 18 · 19 · 20 · 21 · 22 · 23 · 24 · 25 · 26–30 · Más de 30

**P5 Género** — *Opción múltiple*, opcional
- Mujer · Hombre · No binario · Prefiero no decir · Otro: ___

**P6 ★ Área de tu carrera** — *Opción múltiple*, obligatoria
- Ingenierías y ciencias exactas
- Ciencias de la salud
- Ciencias sociales y humanidades
- Económico-administrativas
- Artes
- Ciencias agropecuarias
- Otra: ___

**P7 Semestre que cursas** — *Desplegable*, opcional
- 1 · 2 · 3 · 4 · 5 · 6 · 7 · 8 · 9 · 10 o más

---

## Sección 3 — Tu celular

**P8 ★ ¿Qué tipo de celular usas principalmente?** — *Opción múltiple*, obligatoria
- Android · iPhone · No sé

**P9 ★ Marca de tu celular** — *Desplegable*, obligatoria
- Samsung · Motorola · Xiaomi / Redmi / POCO · Huawei · Honor · OPPO · Realme · Vivo · Apple (iPhone) · Google Pixel · ZTE · Otra

**P10 Modelo de tu celular** — *Respuesta corta*, opcional
- Ayuda: "Lo encuentras en Ajustes > Acerca del teléfono. Ej.: Galaxy A54, Redmi Note 13"

**P11 ★ ¿Tu celular tiene la tienda Google Play?** — *Opción múltiple*, obligatoria
- Sí · No (por ejemplo, algunos Huawei usan AppGallery) · No sé · Tengo iPhone

**P12 ★ Además de tu celular, ¿qué otros dispositivos usas a diario para redes sociales o video?** — *Casillas de verificación*, obligatoria
- Ninguno, solo el celular
- Otro celular
- Tablet
- Computadora
- Televisión o consola

---

## Sección 4 — Tu uso del celular

**Descripción de la sección:**

> Para la siguiente pregunta, si puedes, **revisa el dato real** en tu celular:
> - **Android:** Ajustes > Bienestar digital
> - **Huawei:** Ajustes > Tiempo de pantalla
> - **iPhone:** Ajustes > Tiempo en pantalla
>
> Si no lo encuentras, escribe tu mejor estimación.

**P13 ★ El dato que vas a escribir es:** — *Opción múltiple*, obligatoria
- El dato real que vi en mi celular
- Una estimación

**P14 ★ Tiempo de pantalla de AYER — horas** — *Respuesta corta*, obligatoria
- Validación: Número · Entero · entre 0 y 24

**P15 ★ Tiempo de pantalla de AYER — minutos** — *Respuesta corta*, obligatoria
- Validación: Número · Entero · entre 0 y 59

**P16 ¿Cuántas veces desbloqueaste el celular ayer?** — *Respuesta corta*, opcional
- Ayuda: "Aparece en la misma pantalla como 'desbloqueos'. Déjalo vacío si no aparece."
- Validación: Número · Entero · entre 0 y 1000

**P17 ★ ¿Cuáles de estas apps usas casi todos los días?** — *Casillas de verificación*, obligatoria
- TikTok · Instagram · YouTube · Facebook · WhatsApp · X (Twitter) · Snapchat · Discord · Reddit · Pinterest · Threads · Twitch · Netflix u otra app de series · Videojuegos en el celular · Otra: ___

**P18 ★ ¿Cuál es la app que más tiempo te quita?** — *Desplegable*, obligatoria
- (las mismas opciones de P17)

**P19 ★ ¿Usas alguna red social desde el navegador en vez de la app?** — *Opción múltiple*, obligatoria
- Nunca · A veces · Seguido · Solo uso redes desde el navegador

---

## Sección 5 — La noche y el sueño

**P20 ★ Entre semana, ¿a qué hora sueles dormirte?** — *Opción múltiple*, obligatoria
- Antes de las 22:00 · 22:00–23:00 · 23:00–00:00 · 00:00–01:00 · 01:00–02:00 · 02:00–03:00 · 03:00–05:00 · Después de las 05:00 · Es muy variable

**P21 ★ En fin de semana, ¿a qué hora sueles dormirte?** — *Opción múltiple*, obligatoria
- (mismas opciones que P20)

**P22 ★ Entre semana, ¿a qué hora sueles despertarte?** — *Opción múltiple*, obligatoria
- Antes de las 06:00 · 06:00–07:00 · 07:00–08:00 · 08:00–09:00 · 09:00–10:00 · Después de las 10:00 · Es muy variable

**P23 ★ ¿Con qué frecuencia sigues usando el celular después de la hora en que querías dormirte?** — *Opción múltiple*, obligatoria
- Nunca · Una vez por semana o menos · 2–3 veces por semana · 4–5 veces por semana · Casi todos los días

**P24 ¿Qué es lo último que sueles hacer en el celular antes de dormir?** — *Casillas de verificación*, opcional
- Redes sociales · Ver videos · Ver series · Jugar · Mensajes · Escuchar música o pódcast · Nada, lo dejo antes · Otra: ___

---

## Sección 6 — Sesiones largas

**P25 ★ ¿Con qué frecuencia abres una app "solo un momento" y terminas usándola mucho más de lo que querías?** — *Opción múltiple*, obligatoria
- Nunca · Rara vez · Algunas veces por semana · Una vez al día · Varias veces al día

**P26 ★ Cuando estás en una red social, ¿después de cuánto tiempo seguido sientes que "se te fue el tiempo"?** — *Opción múltiple*, obligatoria
- 15 min · 30 min · 45 min · 1 hora · 1 h 30 min · 2 horas o más · Nunca lo siento

**P27 ★ ¿En qué momentos del día te pasa más?** — *Casillas de verificación*, obligatoria
- Al despertar · Camino a la escuela o en transporte · Entre clases · Durante clases · Comiendo · En la tarde · En la noche · En la madrugada · No me pasa

**P28 Cuando por fin dejas la app, ¿qué suele hacer que pares?** — *Casillas de verificación*, opcional
- Me llega una notificación o mensaje · Alguien me habla · Se acaba la batería · Me aburro · Me doy cuenta de la hora · Me empiezo a sentir mal · Me da sueño · Me obliga un límite de tiempo · Otra: ___

**P29 ★ ¿Con qué frecuencia usas el celular al mismo tiempo que ves series, juegas o usas la computadora?** — *Opción múltiple*, obligatoria
- Nunca · Rara vez · A veces · Seguido · Casi siempre

---

## Sección 7 — Emociones y contenido

**P30 ★ Después de usar estas apps 30 minutos o más, ¿cómo te sueles sentir?** — *Cuadrícula de opción múltiple*, obligatoria (una respuesta por fila)
- **Filas:** TikTok · Instagram · YouTube · Facebook · X (Twitter) · Videojuegos
- **Columnas:** Mucho peor · Algo peor · Igual · Algo mejor · Mucho mejor · No la uso

**P31 ★ ¿Con qué frecuencia te encuentras contenido que te altera (violencia, tragedias, peleas, o contenido que te hace sentir mal contigo)?** — *Opción múltiple*, obligatoria
- Nunca · Rara vez · Algunas veces por semana · Casi todos los días · Varias veces al día

**P32 Cuando te encuentras ese contenido, ¿qué sueles hacer?** — *Opción múltiple*, opcional
- Lo sigo viendo · Paso al siguiente · Cierro la app · Depende del día · No me pasa

**P33 ¿Qué te suele dejar ese contenido?** — *Casillas de verificación*, opcional
- Enojo · Tristeza · Ansiedad · Miedo · Me comparo o me siento inseguro/a · Nada, me es indiferente · Otra: ___

---

## Sección 8 — Escala de adicción a redes sociales (Bergen, BSMAS)

> ⚠️ **Antes de aplicar:** las frases de abajo son una **paráfrasis de referencia** para la estructura. Sustitúyelas por la **versión validada en español** de la Bergen Social Media Addiction Scale (Andreassen et al., 2016) y cita la validación que uses. Revisa sus condiciones de uso.

**P34 ★ Durante los últimos 12 meses, ¿con qué frecuencia…** — *Cuadrícula de opción múltiple*, obligatoria
- **Filas:**
  1. …pasaste mucho tiempo pensando en las redes sociales o planeando usarlas?
  2. …sentiste la necesidad de usar las redes sociales cada vez más?
  3. …usaste las redes sociales para olvidarte de problemas personales?
  4. …intentaste reducir el uso de las redes sociales sin lograrlo?
  5. …te sentiste inquieto/a o molesto/a cuando no podías usar las redes sociales?
  6. …usaste tanto las redes sociales que afectó tus estudios o tu trabajo?
- **Columnas:** Muy rara vez (1) · Rara vez (2) · A veces (3) · A menudo (4) · Muy a menudo (5)

---

## Sección 9 — Tu experiencia con límites

**P35 ★ ¿Cuáles de estas has usado para limitar tu uso del celular?** — *Casillas de verificación*, obligatoria
- Bienestar digital / Tiempo de pantalla del celular
- El límite de tiempo dentro de TikTok, Instagram o YouTube
- Una app externa (Opal, ScreenZen, one sec, Forest, etc.)
- Modo concentración o No molestar
- Borrar la app por un tiempo
- Dejar el celular en otro cuarto
- Ninguna

**P36 ★ De lo que usaste, ¿qué pasó?** — *Opción múltiple*, obligatoria
- Lo sigo usando y me funciona
- Lo sigo usando, pero me lo salto seguido
- Lo dejé de usar
- No he usado ninguno

**P37 ★ Si te lo saltabas o lo dejaste, ¿por qué?** — *Casillas de verificación*, obligatoria
- Era demasiado fácil saltárselo
- Era demasiado estricto
- Me molestaba o me interrumpía
- Se me olvidaba activarlo
- Necesitaba la app para la escuela o el trabajo
- Gastaba batería o hacía lento el celular
- No aplica
- Otra: ___

**P38 ¿Has intentado reducir tu uso del celular por tu cuenta?** — *Opción múltiple*, opcional
- Sí, y lo logré · Sí, pero no lo logré · No, no he querido · No, no siento que lo necesite

---

## Sección 10 — Opinión sobre algunas ideas

**Descripción de la sección:**

> Estas son ideas para una app que ayude a regular el uso del celular. Queremos tu opinión sincera: no hay respuestas correctas.

**P39 ★ ¿Qué tan útil te parecería cada idea para ti?** — *Cuadrícula de opción múltiple*, obligatoria
- **Filas:**
  - A. Tú eliges tus límites con anticipación, cuando estás tranquilo/a.
  - B. Al pasarte del límite, en vez de "¿estás seguro?", tienes que esperar unos segundos y escribir por qué quieres entrar.
  - C. Al querer pasarte del límite, aparece un mensaje que tú mismo/a te escribiste antes.
  - D. Niveles: empiezas con límites más estrictos y ganas más libertad si cumples varios días seguidos.
  - E. Una persona de confianza recibe un aviso **solo** si rompes tu acuerdo. No ve tus mensajes ni qué apps usas.
  - F. Bloqueo de redes en la noche, a partir de una hora que tú eliges.
  - G. Preguntas de un toque sobre cómo te sientes después de usar una app.
  - H. Un reporte semanal de qué apps te hacen sentir mejor o peor.
  - I. Sugerencias según tus hábitos (ej.: "los viernes sueles desvelarte, ¿adelanto el bloqueo?").
- **Columnas:** Nada útil (1) · Poco útil (2) · Algo útil (3) · Útil (4) · Muy útil (5)
- En "Configuración" de la pregunta: **Ordenar las filas aleatoriamente** (evita que las primeras salgan favorecidas).

**P40 ★ ¿Cuáles de esas ideas te harían desinstalar la app?** — *Casillas de verificación*, obligatoria
- A · B · C · D · E · F · G · H · I · Ninguna

**P41 ★ Si usaras la idea E, ¿quién sería tu persona de confianza?** — *Casillas de verificación*, obligatoria
- No quisiera a nadie · Un amigo o amiga · Mi pareja · Mamá o papá · Un hermano o hermana · Un psicólogo o psicóloga · Otra: ___

---

## Sección 11 — Participar en una app de investigación

**Descripción de la sección:**

> Imagina una app de investigación que registra **solo cuándo y cuánto** usas cada app. **Nunca** tus mensajes, los videos que ves ni lo que escribes. Los datos se guardarían de forma anónima.

**P42 ★ ¿Instalarías una app así para apoyar una investigación?** — *Opción múltiple*, obligatoria
- Sí · Tal vez · No

**P43 ★ ¿Durante cuánto tiempo estarías dispuesto/a a tenerla?** — *Opción múltiple*, obligatoria
- 1 semana · 2 semanas · 4 semanas · 6 semanas · 8 semanas o más · No la instalaría

**P44 ★ ¿Qué estarías dispuesto/a a compartir de forma anónima?** — *Casillas de verificación*, obligatoria
- Tiempo total de uso del celular
- Qué apps uso y cuánto tiempo
- A qué horas uso el celular
- Cuántas veces desbloqueo el celular
- Respuestas cortas sobre cómo me siento
- Nada

**P45 ★ Para funcionar, la app pediría dos permisos de Android: "Accesibilidad" (para saber qué app está abierta) y "Acceso a datos de uso". ¿Qué tan cómodo/a te sentirías al darlos?** — *Escala lineal*, obligatoria
- 1 = Nada cómodo/a · 5 = Totalmente cómodo/a

**P46 ★ ¿Cuántas preguntas de un toque al día (ej. "¿cómo te sientes? 😞 😐 🙂") estarías dispuesto/a a responder?** — *Opción múltiple*, obligatoria
- Ninguna · 1–2 · 3–4 · 5–6 · 7 o más

**P47 ★ ¿Qué te motivaría a participar?** — *Casillas de verificación*, obligatoria
- Recibir un reporte personal de mi uso al final
- Ayudar a la investigación
- Una constancia de participación
- Participar en una rifa
- Nada me motivaría
- Otra: ___

**P48 ★ ¿Qué te preocuparía de una app así?** — *Casillas de verificación*, obligatoria
- Mi privacidad
- Que gaste batería o haga lento el celular
- Que alguien vea mis datos
- Que me bloquee algo importante
- Que me interrumpa mucho
- Nada
- Otra: ___

---

## Sección 12 — Para terminar

**P49 ¿Qué te ayudaría de verdad a usar mejor el celular?** — *Párrafo*, opcional

**P50 ¿Algún comentario sobre la encuesta o sobre la idea?** — *Párrafo*, opcional

**P51 ★ ¿Te gustaría participar en las pruebas de la app?** — *Opción múltiple*, obligatoria
- Sí, quiero dejar mi contacto
- Tal vez más adelante
- No

**Texto debajo de P51:**

> Si quieres participar, deja tu contacto en **este formulario aparte**: [enlace al formulario de contacto]. Está separado para que tus respuestas de esta encuesta sigan siendo anónimas.

---

## Sección 13 — Gracias

> ¡Gracias por tu tiempo!
>
> Si en algún momento sientes que necesitas hablar con alguien, la **Línea de la Vida** atiende gratis las 24 horas: **800 911 2000**. También puedes acudir al servicio de psicología de tu universidad.

*(Esta sección también es el destino de quienes no cumplen los filtros de P2 y P3.)*

---

## Formulario aparte: contacto para las pruebas

Un segundo Google Form, **sin relación** con las respuestas de la encuesta:

1. Nombre o apodo — *Respuesta corta*
2. Correo o WhatsApp para contactarte — *Respuesta corta*
3. Tipo de celular — *Opción múltiple*: Android · iPhone
4. Marca — *Desplegable* (mismas opciones que P9)
5. Aviso de privacidad breve: el contacto solo se usa para invitar a las pruebas y se borra al terminar el estudio.

---

## Plan de análisis (resumen)

| Pregunta | Cómo se analiza | Qué se decide |
|---|---|---|
| P8, P9, P11 | % por plataforma y marca | Android primero; cuánta prioridad darle a Huawei sin Google |
| P12 | % que usa otros dispositivos | Qué tanto se "escapa" el uso fuera del celular (limitación del estudio) |
| P13–P15 | Mediana del tiempo, comparando dato real vs estimación | Justificación del problema |
| P17, P18 | Frecuencias | Catálogo inicial de apps "públicas" del esquema |
| P19 | % que usa el navegador | Prioridad de cubrir el navegador |
| P20–P23 | Distribución de horas de dormir | **Confirmar o mover la hora de corte de las 05:00**; ventana de "noche" |
| P26 | Mediana y distribución | **Confirmar o ajustar el umbral de 45 min** de la etiqueta a) |
| P27 | Frecuencias por momento del día | Variables del modelo; momentos para preguntar el ánimo |
| P30 | Promedio por app | Apps prioritarias en las preguntas de ánimo |
| P34 | Puntaje Bergen (6–30) | Perfil de la muestra; correlación con P23 y P25 |
| P36, P37 | Frecuencias | Argumento de diferenciación frente a las apps actuales |
| P39, P40 | Promedio de utilidad y % de rechazo por idea | Orden de construcción de la v2; qué replantear |
| P43 | Distribución | **Duración realista del estudio formal** |
| P44, P45 | % de aceptación | Qué datos registrar sin espantar a los participantes |
| P46 | Mediana | **Frecuencia máxima de preguntas de ánimo** |
| P47, P48 | Frecuencias | Incentivos y mensajes del consentimiento de la app |

Recordatorio: P42 y P43 miden **intención**. La gente suele decir que sí y luego no instala la app. Se usan como techo optimista, no como predicción de cuántos participarán.
