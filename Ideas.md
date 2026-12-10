## Ideas
Este apartado Claude voy a ir registrando de vez en cuando mis ideas para este proyecto, en medida para que no este gastando contexto en el chat de la sesion.
Me faltaria añadir todas las ideas que ya platicamos en la sesion, si puedes añadirlas me agradaria bastante para que pueda recordarlas tambien.
Voy a realizar dos apartados, uno de tus ideas y otro de mis ideas
Claude(autorellenalo porfavor):
1.- **Contrato de Ulises (compromiso previo):** el usuario se pone el límite con la cabeza fría, para su yo impulsivo. No es la app la que obliga.
2.- **Mensaje para tu yo futuro:** al escribir el contrato, el usuario deja un mensaje (texto o audio) que verá al intentar romperlo.
3.- **Fricción escalonada en vez de "¿estás seguro?":** cada intento de saltarse el límite cuesta más (pregunta → mensaje propio + espera → escribir por qué → respiración, poema o micro-lección). Combate la habituación.
4.- **Preguntas rotativas** de cinco tipos: intención, emoción, consecuencia, alternativa y recuerdo ("la última vez que entraste a esta hora dijiste que te sentiste peor").
5.- **Prórrogas cada vez más cortas:** 15 → 10 → 5 min, con un máximo diario.
6.- **Registro emocional y reporte semanal por app:** "Instagram te dejó en 2/5, YouTube en 4/5". El usuario saca sus propias conclusiones.
7.- **Renegociación con enfriamiento:** endurecer el contrato aplica de inmediato; aflojarlo tarda 24 h. No se negocia con las sirenas cantando.
8.- **Detectar la desinstalación con un "latido":** el teléfono reporta cada cierto tiempo; si deja de hacerlo, se avisa al testigo.
9.- **Avisos al testigo por correo o Telegram:** funciona en Huawei sin Firebase y el testigo no necesita instalar nada.
10.- **Sub-estudio micro-aleatorizado:** cada día se sortea fricción escalonada o confirmación estática, para comparar con pocos participantes.
11.- **Catálogo de "bright patterns":** lo contrario a los dark patterns. Es un aporte que les sirve a otros desarrolladores.
12.- **Ganar minutos con actividades sanas** (caminar, leer). Trabajo futuro.
13.- **Difusión académica:** artículo en MexIHC o CONISOFT, código abierto y dataset seudonimizado.

Yo:
1.- Se me ocurrio una modalidad en la que se pueda contactar ayuda psicologica a traves de esta aplicacion, no se que tan complejo sea, pero podria conversar con psicologos publicos y que traten de dar su granito de arena en este proyecto.
2.- No se si sea idea o regla, pero al final del dia no hay que quitarles la libertad a los usuarios, al final del dia ellos son libres de hacer lo que quieran, el enfoque de la app es aportar alternativas, no obstante tampoco pienso darles salidas faciles, a menos que desinstalen la app esta funcionara haciendo tests constantes evaluando al usuario, talvez si privando de su libertad a los usuarios, siendo por su propio bien, es rara esta idea y si la puedes plantear mejor me ayudaria bastante, se que es algo contradictoria, pero hay veces hay que tener mano dura dependiendo el caso.
3.- Contactar con creadores de contenido enfocados en este tipo de temas para poder darle difusion al proyecto.
4.- Que la app no sea invasiva y dañe el dispostivo alentandolo en segundo plano, se buscara optimizar en mayor medida que la app pueda trabajar sin alentar el sistema del telefono.
5.- ¿Y si no es una app sino un launcher? Se tiene más libertad, por ejemplo para reacomodar el acceso rápido o cosas así. (2026-11-27)
6.- Que la laptop del servidor también sea mi servidor personal: Minecraft, una nube para mis dispositivos, Plex, Glance, Portainer, Nextcloud, Tailscale, Obsidian + Syncthing, n8n, Home Assistant, un panel de la red y más. Hay que explotar bien esta laptop vieja. (2026-12-02)
...

---

### Notas de Claude sobre tus ideas

**Tu idea 1 (ayuda psicológica):** buena, y en parte es obligatoria: el comité de ética va a pedir un protocolo por si alguien reporta malestar. Para la versión 1, propongo un botón de "Necesito hablar con alguien" con la Línea de la Vida (800 911 2000) y el servicio de psicología de la universidad, que nunca se bloquea. Un chat con psicólogos dentro de la app requiere convenios, horarios y responsabilidad clínica: mejor como alianza a futuro. Los psicólogos que consultes para la tesis podrían ser el primer contacto.

**Tu idea 2 (libertad vs. mano dura):** no es contradictoria, es justo la idea del contrato. Planteada así:

> **Libertad para entrar y salir del contrato; firmeza dentro de él.**
> El usuario es libre de firmar el contrato y de terminarlo. Mientras está vigente, la app es firme: no da salidas fáciles, porque eso es lo que el propio usuario pidió con la cabeza fría. La "mano dura" no la impone la app: la eligió el usuario.

Cómo se traduce en diseño:
- Al inicio (nivel 1) el contrato es estricto. Se suaviza solo con hábitos demostrados.
- Las salidas existen (prórroga, emergencia, desinstalar), pero **cuestan** (fricción) y **se notan** (racha, testigo).
- Aflojar el contrato tarda 24 h; endurecerlo es inmediato.
- Ojo con los "tests constantes": si la app pregunta demasiado, la gente la desinstala (fatiga). Mejor preguntas breves y por muestreo, en momentos clave.

En la tesis esto se puede apoyar en el **paternalismo libertario** (Thaler y Sunstein, *Nudge*) y en la literatura sobre mecanismos de compromiso previo.

**Tu idea 3 (creadores de contenido):** sirve para la difusión, pero también para **reclutar participantes**. Lo ideal es hacerlo después de tener resultados o para la segunda ronda, para no sesgar la muestra con gente que ya está muy motivada.

**Tu idea 4 (no alentar el teléfono):** totalmente de acuerdo. La volví requisito y métrica de la tesis (consumo de batería, memoria y cierres por el sistema en Huawei). Clave técnica: escuchar eventos del `AccessibilityService` en vez de consultar cada segundo, y procesar en lotes.

**Tu idea 5 (launcher):** buena idea, pero como **complemento**, no como reemplazo. Se decide en la **Fase 3 (Diseño)**.

- **Lo que gana:** controla la pantalla de inicio, donde empieza casi todo. Puede esconder TikTok de la vista, mostrar los íconos en gris, poner arriba lo útil (mapas, música, escuela), mostrar el tiempo usado hoy y preguntar "¿para qué lo abres?" **antes** de abrir. Es fricción antes del impulso, no después del límite.
- **Lo que no puede hacer solo:** las apps también se abren desde notificaciones, desde "recientes", desde enlaces de otras apps o desde la búsqueda, y nada de eso pasa por el launcher. Tampoco sabe **cuánto tiempo** se queda alguien en una app. Para medir y para el contrato se sigue necesitando el servicio en segundo plano.
- **Su costo:** cambiar la pantalla de inicio es lo más invasivo que se le puede pedir a alguien (pierde sus widgets, carpetas y costumbres). Eso puede subir el abandono del estudio. Además, hacer un buen launcher es mucho trabajo.
- **Ya existen** launchers minimalistas (Olauncher, Before Launcher…), así que también habría que diferenciarse.
- **Propuesta:** la app sigue siendo el centro (servicio + datos + contrato) y el launcher es un **modo opcional** más adelante. En la encuesta se puede preguntar si cambiarían su pantalla de inicio. Hay que probar si los Huawei dejan cambiar el launcher predeterminado.

**Tu idea 6 (servidor personal en la misma laptop):** *(Actualización 2026-12-03: ya se empezó con **Jellyfin**, que funciona en el Roku de la casa. Ver [servidor.md](docs/tecnico/servidor.md), sección 6.1.)* sí se puede: Debian es la base y casi todo eso corre en Docker encima. La instalación de hoy (Debian cifrado, sin escritorio, con SSH) sirve igual para todo. El límite no es Debian, es el equipo: **Celeron N3050 (2 núcleos, muy modesto), 4 GB de RAM y un disco duro HDD de 2016**. Se decide después de terminar el servidor de la tesis, una cosa a la vez.

| Servicio | ¿Le alcanza a esta laptop? |
|---|---|
| Tailscale | ✅ Ligero. Ya está en el plan del servidor (túnel). |
| Portainer, Glance | ✅ Ligeros (administrar Docker y una página de inicio con todo). |
| Syncthing (+ Obsidian) | ✅ Ligero. Sincroniza carpetas entre dispositivos; buena "nube" sencilla. |
| Home Assistant (versión contenedor) | ✅ Razonable. |
| n8n | 🟡 Cabe, pero usa memoria. |
| Nextcloud | 🟡 Funciona, pero lento con este procesador y un HDD. Syncthing hace casi lo mismo gastando mucho menos. |
| Plex | 🟡 Solo si los videos se reproducen tal cual. Convertir video al vuelo (transcodificar) es demasiado para este procesador. Alternativa libre: Jellyfin. |
| Minecraft | 🔴 Lo más pesado de la lista. Con 1 o 2 jugadores tal vez, con tirones. Bedrock pesa menos que Java. |

Propuestas de Claude para la misma laptop:
- **AdGuard Home** (o Pi-hole): bloquea anuncios y rastreadores para toda la red de la casa. Muy ligero. Podría ser el "panel de la red".
- **Uptime Kuma**: avisa si algún servicio se cae. Le sirve también al servidor de la tesis.
- **La mejora que más rinde:** cambiar el HDD por un SSD. Después, si se puede, más RAM.
- **Diun** (o Watchtower): avisa cuando hay versión nueva de un contenedor. Hace falta porque las actualizaciones automáticas de Debian no actualizan Docker. *(2026-12-09)*
- **Restic** (o Kopia): respaldos cifrados y automáticos. Primero para los datos de la tesis, y después para el homelab. *(2026-12-09)*
- **Un vigilante fuera de casa** (como Healthchecks.io): Uptime Kuma no puede avisar si se apaga la laptop entera; algo externo que espere una señal suya cada pocos minutos sí. Le sirve al servidor de la tesis. *(2026-12-09)*
- **Portainer: mejor no.** Da acceso total a Docker (equivale a ser root) y con SSH y Compose ya alcanza. *(2026-12-09)*

Dos cuidados:
- **Los datos del estudio van primero.** Son datos de salud mental de personas reales: cada servicio extra es una puerta más que cuidar. Los servicios personales, solo dentro de Tailscale (nunca públicos) y separados de la base de datos de la tesis.
- **Memoria:** PostgreSQL + API + Grafana ya ocupan cerca de 1 GB. Con 4 GB caben unos pocos servicios más, no todos a la vez.
