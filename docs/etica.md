# Ética

> **Estado:** 🔵 Vivo · 🟡 pendiente de revisión del autor.
> Este documento **nunca se da por terminado**: se pule durante todo el proyecto y se revisa con el asesor y, si aplica, con el comité de ética de la UAEH. Cada fase de la [hoja de ruta](../ROADMAP.md) tiene que pasar por aquí.

Una app que limita lo que haces y registra cómo usas tu celular toca cosas delicadas: tu libertad, tu privacidad y tu salud mental. Por eso la ética no es un trámite al final, sino una parte central del diseño.

---

## 1. Postura del proyecto

Tres ideas que guían todo lo demás:

1. **No satanizar.** Las redes sociales, los videos y los juegos no son malos por sí mismos: también conectan, informan y entretienen. El problema es usarlos en automático y en contra de lo que uno mismo quiere. La app no juzga ni a las apps ni a quien las usa.
2. **Solo hábitos.** La app ayuda a mejorar hábitos. No cura, no diagnostica, no trata adicciones ni problemas de salud mental, y nunca debe presentarse como si lo hiciera.
3. **Honestidad sobre la libertad.** Mientras el contrato está vigente, la app **sí limita** al usuario. No se esconde detrás de la palabra "libertad": lo dice claro desde el principio.

## 2. Autonomía: qué libertad se quita y por qué

| Pregunta | Respuesta del proyecto |
|---|---|
| **¿La app quita libertad?** | Sí: durante el contrato limita el uso de las apps que el usuario eligió. |
| **¿Quién decide qué se limita?** | Solo el usuario, con la cabeza fría, al escribir su contrato. La app nunca agrega restricciones por su cuenta (la IA solo sugiere). |
| **¿Por qué se justifica?** | Porque el propio usuario la cede para lograr algo que él quiere (dormir mejor, perder menos tiempo, sentirse mejor). Es un bien común entre la app y el usuario, no un bien que alguien más decide por él. |
| **¿Cómo la recupera?** | Renegociando su contrato cada semana o saliéndose de él. Puede costar un poco (fricción, espera de 24 h para aflojar), pero **nunca es imposible**. |
| **¿Qué nunca se limita?** | Llamadas, mensajes de emergencia, mapas, apps de salud y lo que el usuario marque como esencial. |

**Líneas que la app nunca cruza:**
- No avergüenza ni culpabiliza al usuario por romper su contrato.
- No usa trucos para retenerlo (los mismos *dark patterns* que critica): nada de notificaciones manipuladoras, rachas que generen ansiedad ni mensajes de miedo.
- No hace imposible salir del contrato ni desinstalar la app.
- No decide por el usuario lo que es "bueno" para él.

## 3. Privacidad

- Se registra **cuándo y cuánto** se usa el celular. **Nunca el contenido**: ni mensajes, ni videos, ni lo que se escribe en otras apps.
- Lo que el usuario escribe en la app (su mensaje para el yo futuro, sus respuestas a la fricción) **se queda en su teléfono**.
- Los nombres de apps sensibles (de citas, de salud, de religión) no salen del teléfono: solo su categoría.
- Ningún dato de participantes, familiares o casos cercanos se sube a este repositorio.
- Detalle técnico: [tecnico/esquema-datos.md](tecnico/esquema-datos.md), sección 3.

## 4. El testigo: un riesgo que hay que cuidar

El testigo ayuda a cumplir el contrato, pero **podría usarse para controlar a alguien** (por ejemplo, una pareja o un familiar que presiona). Por eso:

- El testigo **solo** recibe un aviso de ruptura. Nunca ve qué apps, cuánto tiempo ni ningún contenido.
- El usuario puede **quitar al testigo cuando quiera**, sin esperar ni dar explicaciones. *(Esto es una excepción a la regla de las 24 h: la seguridad de la persona va antes que el compromiso.)*
- El testigo también da su consentimiento y sabe exactamente qué va a recibir.
- **Por pensar:** ¿cómo detectar o prevenir que alguien sea obligado a usar la app?

## 5. Posibles daños y cómo reducirlos

| Posible daño | Cómo se reduce |
|---|---|
| Culpa o ansiedad por romper una racha | Mensajes neutros, sin castigo; la racha se puede retomar; la renegociación evita metas imposibles |
| Quedar fuera de algo importante (familia, escuela, trabajo) | Apps esenciales nunca se bloquean; botón de emergencia |
| Sentirse vigilado | Solo metadatos, nunca contenido; el usuario ve todo lo que se registra |
| Que alguien en crisis use la app en lugar de pedir ayuda | Aviso claro de que no es una herramienta clínica; protocolo de malestar (sección 8) |
| Falsas alarmas al testigo | El servidor no cuenta sus propias caídas; primero se avisa al usuario ([tecnico/servidor.md](tecnico/servidor.md)) |
| Filtración de datos | Datos mínimos, seudonimizados, cifrados y con respaldo seguro |

## 6. Consentimiento

- **Personas adultas:** consentimiento informado, en lenguaje claro: qué se registra, para qué, cuánto dura, quién ve qué, cómo salir y cómo borrar sus datos.
- **El testigo:** su propio consentimiento.
- **Menores de edad** (etapa posterior): consentimiento de los padres + asentimiento del menor + aprobación del comité de ética. Con menores, el riesgo de que la app se use como control es mayor y hay que pensarlo aparte.

## 7. Ley de protección de datos (México)

Aplica la Ley Federal de Protección de Datos Personales en Posesión de los Particulares:
- Recolectar solo lo mínimo necesario.
- Aviso de privacidad.
- Seudonimizar (cambiar el nombre por un código).
- Derecho a pedir que se borren los datos.

## 8. Protocolo de malestar

Si alguien reporta un ánimo muy bajo de forma repetida:
- La app muestra recursos de ayuda: **Línea de la Vida 800 911 2000** (gratis, 24 h) y servicios de psicología.
- El investigador sabe qué hacer y a quién canalizar.
- **Por definir con un profesional:** qué cuenta como "muy bajo" y "repetido", y qué hace exactamente el investigador.

## 9. Preguntas para la facultad

- [ ] ¿La encuesta necesita aprobación del comité de ética?
- [ ] ¿El estudio con la app la necesita?
- [ ] ¿Se pueden guardar datos de participantes en un servidor propio (laptop) o debe ser institucional?

## 10. Por pulir

Lista viva de lo que falta pensar. Se agrega lo que vaya surgiendo.

- [ ] Redactar el consentimiento informado.
- [ ] Redactar el aviso de privacidad.
- [ ] Definir el protocolo de malestar con un psicólogo.
- [ ] Revisar con un psicólogo que la fricción y los mensajes no generen culpa.
- [ ] Cómo evitar que el testigo se use para controlar a alguien.
- [ ] Qué pasa con los datos al terminar el estudio (cuánto tiempo se guardan, cuándo se borran).
- [ ] Reglas especiales para menores de edad.
- [ ] Revisar la literatura sobre ética de los *nudges* y del diseño persuasivo.
