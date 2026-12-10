# Bitácora de decisiones

> **Estado:** 🔵 Vivo — se agrega una entrada cada vez que se decide algo.

Una entrada por decisión: qué se decidió, qué alternativas había y por qué. La más reciente va arriba.

---

### 2026-12-09 · Syncthing para tener las mismas carpetas en todos los aparatos
- **Decisión:** Syncthing en el servidor (Docker), la PC y el teléfono.
- **Alternativas:** Nextcloud; la nube de una empresa.
- **Por qué:** es mucho más ligero que Nextcloud para esta laptop, no pide cuenta y funciona en el Huawei sin Google.
- **Costo que se acepta:** no es un respaldo, y la app del teléfono la mantiene la comunidad. Los datos de la tesis nunca van en una carpeta sincronizada.

### 2026-12-09 · Diun solo avisa, y sin acceso a Docker
- **Decisión:** Diun avisa de versiones nuevas a partir de una lista escrita a mano. No actualiza nada.
- **Alternativas:** darle acceso a Docker para que encuentre solo los contenedores; Watchtower, que además actualiza solo.
- **Por qué:** el acceso a Docker equivale a ser root (por eso tampoco se puso Portainer), y una actualización automática puede romper un servicio sin que nadie esté viendo.
- **Costo que se acepta:** actualizar a mano y acordarse de agregar los servicios nuevos a la lista.

### 2026-12-09 · Los avisos del servidor llegan por Telegram
- **Decisión:** Uptime Kuma avisa de las caídas con un bot de Telegram.
- **Alternativas:** ntfy, una app hecha solo para recibir avisos.
- **Por qué:** funciona en el Huawei sin Google y no necesita el DNS de la casa, así que si lo que se cae es AdGuard, lo más probable es que el aviso llegue igual.
- **Costo que se acepta:** los avisos pasan por los servidores de Telegram. Solo dicen qué servicio se cayó; **nunca deben llevar datos de participantes**.

### 2026-12-09 · La laptop es homelab y servidor de la tesis a la vez
- **Decisión:** la misma laptop da servicios personales (homelab) y, en la Fase 4, dará el servidor de la tesis. Comparten la base (Debian cifrado, SSH con llave, firewall, Docker, Tailscale) y se separan con unas reglas: datos de la tesis aparte, puertas distintas, si falta memoria manda la tesis, sin experimentos durante el estudio y respaldos de la tesis primero. [servidor.md](tecnico/servidor.md) se reorganizó en esas dos partes.
- **Alternativas:** una segunda máquina para el homelab (más gasto y más cosas que cuidar); dejar la laptop solo para la tesis (se pierde lo que se aprende con el homelab).
- **Por qué:** el homelab sirve para aprender lo mismo que pide el servidor de la tesis, y hoy la laptop está libre. Lo que se cuida es que un experimento no tumbe datos de personas reales.
- **Costo que se acepta:** 4 GB de RAM para todo. Las reglas son propuestas y se confirman en la Fase 4.

### 2026-12-05 · AdGuard Home solo para los aparatos con Tailscale
- **Decisión:** el bloqueo de anuncios (AdGuard Home en la laptop) lo usan solo los aparatos que tienen Tailscale, configurado en la consola de Tailscale.
- **Alternativas:** ponerlo como DNS de toda la casa en el módem de Starlink (*Custom DNS*); usar el modo *bypass* con un router propio (cuesta dinero).
- **Por qué:** si toda la casa dependiera de la laptop, se quedaría sin internet cuando la laptop cambie de dirección (el módem no deja fijarla) o después de un apagón (espera la frase de cifrado). Con Tailscale, si la laptop falla, basta con apagar Tailscale.
- **Costo que se acepta:** el Roku y los aparatos de la familia no bloquean anuncios.

### 2026-12-04 · Tailscale para entrar al servidor desde fuera de casa
- **Decisión:** el acceso del autor desde fuera (SSH y Jellyfin) va por una red privada de **Tailscale**, sin abrir ningún puerto en el módem.
- **Alternativas:** abrir puertos (con Starlink no funciona, por el CGNAT); montar una VPN propia con WireGuard o Headscale (más trabajo de mantener).
- **Por qué:** funciona con CGNAT, va cifrado de aparato a aparato y tiene app en F-Droid para los Huawei sin Google.
- **Costo que se acepta:** depende de una empresa y de una cuenta. Esa empresa coordina la conexión, pero no ve lo que viaja.
- **Pendiente:** esto es solo para los aparatos del autor. Cómo llegarán los teléfonos de los participantes del estudio se decide aparte (Funnel o Cloudflare Tunnel).

### 2026-12-03 · Jellyfin en Docker como primer servicio personal
- **Decisión:** la laptop también da servicios personales del autor, empezando por **Jellyfin** (videos en casa). Va en **Docker** instalado desde los paquetes de Debian, con red `host` y la carpeta de videos en solo lectura.
- **Alternativas:** Plex (apps muy pulidas, pero pide cuenta en una empresa y cobra la aceleración por hardware); instalar Jellyfin directo sin Docker; Docker desde el repositorio oficial de Docker.
- **Por qué:** Jellyfin es gratis, abierto y tiene app para el Roku de la casa. Con Docker, todo queda escrito en un archivo y se puede repetir en otra máquina. Con los paquetes de Debian, las actualizaciones automáticas también cuidan Docker. Con la red `host`, el firewall `ufw` sigue vigilando los puertos (con la red normal de Docker, Docker se lo salta).
- **Cuidado:** los servicios personales van separados de los datos de la tesis y solo dentro de la casa.

### 2026-12-03 · El servidor se encuentra por nombre, no por IP fija
- **Decisión:** dentro de la casa, la laptop se encuentra por su nombre `.local` (mDNS, con `avahi-daemon`) en vez de una IP fija.
- **Alternativas:** reservar la IP en el módem (el de Starlink no lo permite) o fijarla a mano en la laptop (podría chocar con otro aparato, porque el módem no deja elegir qué números reparte).
- **Por qué:** funciona aunque el módem cambie el número, y no hay que tocar el módem.
- **Más adelante:** con el túnel (por ejemplo Tailscale), la laptop tendrá además una dirección estable que sirve también fuera de casa.

### 2026-12-03 · Así quedó instalada la laptop del servidor (adelantado de la Fase 4)
- **Decisión:** Debian 13 estable sin escritorio, con el disco **cifrado (LUKS + LVM)**, **Secure Boot encendido**, root apagado (se usa `sudo`), **SSH solo con llave**, actualizaciones de seguridad automáticas **sin reinicio automático** y la tapa sin suspender. Detalles en [servidor.md](tecnico/servidor.md), sección 5.
- **Alternativas:** Ubuntu Server LTS; disco sin cifrar (arranca solo después de un apagón); apagar Secure Boot; entrar por SSH con contraseña.
- **Por qué:** Debian es muy estable y ligero para una laptop modesta. El cifrado y la llave protegen datos de salud mental de personas reales. Secure Boot funcionó sin tocarlo, así que no había motivo para apagarlo.
- **Costo que se acepta:** después de un apagón, alguien tiene que escribir la frase de cifrado en la laptop. Por eso las actualizaciones no la reinician solas.
- **Se adelantó** porque preparar la laptop no depende de nada más. Sigue pendiente preguntar a la facultad si los datos reales pueden guardarse en un equipo personal.

### 2026-11-27 · Postura ética: no satanizar, solo hábitos, honestidad sobre la libertad
- **Decisión:** el proyecto dice claramente que (1) no sataniza las redes ni a quien las usa, (2) solo ayuda a mejorar hábitos, y (3) **sí quita libertad** mientras el contrato está vigente, una libertad que el usuario cede por un bien que él eligió. La ética pasa a ser un documento vivo y visible ([etica.md](etica.md)), que se revisa en cada fase.
- **Alternativas:** seguir diciendo "sin quitarte la libertad".
- **Por qué:** decir que no se quita libertad no era del todo cierto, y esa incongruencia sería un problema ante el comité de ética y ante los usuarios.

### 2026-11-27 · Revisiones con pasos que se reabren
- **Decisión:** lo que el autor lee se anota en [revisiones.md](revisiones.md). Si un documento cambia después, su paso en la hoja de ruta se reabre para volver a leerlo.
- **Por qué:** así siempre se sabe qué está revisado en su versión actual.

### 2026-11-27 · Los niveles son opcionales
- **Decisión:** al escribir el contrato, el usuario elige si quiere niveles (empezar estricto y ganar libertad) o un contrato fijo.
- **Por qué:** coherente con la idea central: el usuario escoge sus propias cadenas.
- **Consecuencia para el estudio:** se registra la elección; la comparación entre quienes eligen niveles y quienes no es solo descriptiva, porque se eligen a sí mismos.

### 2026-11-27 · Bajar el ritmo: una meta a la vez
- **Decisión:** el proyecto avanza despacio, una meta a la vez, y cada documento lo revisa y aprueba el autor antes de seguir.
- **Por qué:** en pocas sesiones se juntaron demasiadas ideas y conceptos. Primero hay que entenderlos y ordenarlos; un plan que el autor no entiende no sirve.

### 2026-11-27 · Proyecto de código abierto en GitHub
- **Decisión:** todo el proyecto (documentos, bitácora, código) vive en un repositorio público con licencia MIT.
- **Por qué:** transparencia, que otros puedan aprender y reutilizarlo, y no perder el contexto entre sesiones.
- **Cuidado:** nunca subir datos de participantes ni detalles personales de familiares o casos cercanos.

### 2026-11-27 · La idea es para todo público
- **Decisión:** la app no se limita a estudiantes universitarios. El estudio empieza con personas adultas en general; los adolescentes quedan para una etapa posterior.
- **Alternativas:** solo universitarios (más fáciles de reclutar, pero una muestra muy limitada).
- **Por qué:** el problema no es exclusivo de los estudiantes. Con menores de edad hacen falta más permisos éticos.
- **Consecuencia:** la encuesta borrador (pensada para universitarios) se adaptará a público general en la Fase 2.

### 2026-11-27 · La versión 1 es una app recolectora
- **Decisión:** la v0.1 solo registra datos (no bloquea). El contrato llega en la v0.2.
- **Alternativas:** construir el contrato completo desde la v1.
- **Por qué:** permite probar primero lo más riesgoso (que el servicio sobreviva en Huawei y no gaste batería), junta datos de línea base y alimenta al modelo desde temprano.

### 2026-11-27 · Encuesta exploratoria antes de programar
- **Decisión:** aplicar una encuesta en Google Forms (enero de 2027) antes de cerrar los requisitos.
- **Por qué:** justifica el problema con datos propios, valida parámetros (hora de corte, 45 min, frecuencia del ánimo, duración del estudio) y sirve para reclutar participantes.

### 2026-11-27 · Servidor en una laptop propia con Linux
- **Decisión:** Debian + PostgreSQL + API en TypeScript + Grafana, en Docker.
- **Alternativas:** Supabase, un VPS de pago.
- **Por qué:** gratis, se aprende y es portable gracias a Docker. Riesgos documentados en [tecnico/servidor.md](tecnico/servidor.md). Falta confirmar con la facultad si se permite guardar ahí los datos del estudio.

### 2026-11-27 · Los parámetros no se cambian por fases del estudio
- **Decisión:** se guardan los segmentos crudos; los parámetros de análisis se prueban después y los de intervención se fijan en el piloto o se sortean por día.
- **Alternativas:** fases y subfases con distintos valores (30 s, frecuencia del ánimo, horas sin latido).
- **Por qué:** cambiarlos por fases mezcla su efecto con el del tiempo (cansancio, novedad, exámenes) y le da al modelo datos inconsistentes.

### 2026-11-27 · El día lógico empieza a las 05:00
- **Por qué:** con corte a medianoche, el límite diario se reiniciaría en plena desvelada. Se confirmará con la encuesta (P20–P22).

### 2026-11-27 · Android primero, con Capacitor + plugin nativo
- **Decisión:** React + TypeScript + Vite + Capacitor (como Mitzi), con el servicio de accesibilidad, el overlay y el registro en código nativo y SQLite.
- **Por qué:** el servicio debe funcionar sin el WebView. iOS limita demasiado el análisis de uso.

### 2026-11-27 · El caso cercano es solo un piloto de diseño
- **Decisión:** el caso cercano que motivó el proyecto sirve como piloto de diseño (sus datos no entran en la tesis). El estudio formal es con 20–30 personas adultas.
- **Por qué:** hay sesgo por la cercanía; los menores requieren más permisos éticos.

### 2026-11-27 · La IA solo sugiere
- **Decisión:** los niveles se mueven con reglas transparentes; el modelo solo propone cambios que el usuario acepta o rechaza.
- **Por qué:** si una caja negra quita libertad, se siente injusto y se pierde la confianza.
