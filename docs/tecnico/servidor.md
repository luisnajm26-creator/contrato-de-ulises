# Servidor — laptop propia con Linux

> **Estado:** 🟡 Borrador — se revisará en la Fase 4, antes de montarlo.

Una laptop vieja funciona como servidor principal: recibe los datos del estudio, avisa a los testigos y muestra un panel en tiempo real.

**Ventajas:** gratis, se aprende mucho (vale como parte técnica de la tesis) y la batería funciona como un no-break ante apagones cortos.

---

## Dos usos en una misma laptop

La laptop es **dos cosas a la vez**, y cada una se cuida distinto.

| | Homelab | Servidor de la tesis |
|---|---|---|
| **Para quién** | El autor y su familia | Las personas que participan en el estudio |
| **Qué tiene** | Jellyfin, carpeta compartida, nodo de salida, AdGuard Home, Uptime Kuma, Diun, Syncthing | PostgreSQL, API, Grafana, túnel y Caddy |
| **Desde cuándo** | 2026-12-03 | Fase 4 (todavía no) |
| **Si se rompe** | Una molestia | Se pierden o se exponen datos de salud mental |
| **Forma de trabajar** | Probar sin miedo | Cambios con cuidado y con respaldo |

La **base** (Debian cifrado, SSH con llave, firewall, Docker y Tailscale) es la misma para los dos y está en la sección 5.

**Reglas de convivencia** *(propuestas; se confirman en la Fase 4)*:

1. **Los datos de la tesis van aparte:** su propia carpeta, su propia base de datos y su propio archivo Compose. Ningún servicio personal los lee ni los toca.
2. **Puertas distintas:** el homelab solo se alcanza desde la red de la casa y desde el Tailscale del autor. Lo de la tesis llega únicamente por el túnel.
3. **Si falta memoria (4 GB), manda la tesis:** se apaga el homelab (Jellyfin, AdGuard) antes que PostgreSQL y la API.
4. **Durante el estudio, sin experimentos** que puedan tumbar la laptop. Lo nuevo se prueba antes del estudio o en otra máquina.
5. **Los respaldos de la tesis van primero.**

Las secciones 1 a 4 describen el **servidor de la tesis**. Las secciones 5 a 7 cuentan lo que ya se montó: la base (5), el homelab (6) y lo que falta (7).

---

## 1. Qué hace

| Función | Detalle |
|---|---|
| API de sincronización | Recibe los lotes de registros de cada teléfono (ver [esquema-datos.md](esquema-datos.md)) |
| Avisos al testigo | Correo o Telegram al llegar una `ruptura` o tras X horas sin latido |
| Panel en tiempo real | Participantes activos, días cumplidos, abandono, salud de la app |
| Respaldos | Copia cifrada diaria fuera de la laptop |

## 2. Stack propuesto

- **Sistema:** Debian (estable) o Ubuntu Server LTS, sin entorno gráfico.
- **Base de datos:** PostgreSQL.
- **API:** Node + TypeScript (el mismo lenguaje de la app), con un framework ligero (Fastify o Hono).
- **Panel:** Grafana conectado a PostgreSQL. Da gráficas en tiempo real sin programar un frontend; más adelante se puede hacer uno propio en React.
- **Todo en Docker Compose:** si la laptop falla, el mismo servidor se levanta en otra máquina o en un VPS barato en minutos.

## 3. Problemas a resolver

### 3.1 Que los teléfonos lleguen a la laptop

- El internet de casa suele tener **IP dinámica** y muchas veces **CGNAT** (la IP pública se comparte con otros clientes), así que abrir puertos en el módem puede no funcionar.
- **Solución:** un túnel saliente que no abre puertos: **Cloudflare Tunnel** (necesita un dominio propio) o **Tailscale Funnel** (da una dirección HTTPS gratuita).
- Siempre HTTPS. La app nunca envía datos sin cifrar.

### 3.2 Si la laptop se apaga, el testigo NO debe recibir falsas alarmas

Esta es la trampa más importante:

1. Se va la luz o el internet de casa durante 6 horas.
2. Ningún teléfono puede enviar su latido.
3. Al volver, el servidor ve "6 horas sin latido" de **todos** los participantes y avisa a todos los testigos de una posible desinstalación.

Cómo evitarlo:
- El servidor registra **su propia disponibilidad** (una tabla `servidor_latido` cada minuto). Los huecos en los que el servidor estuvo caído no cuentan.
- Los teléfonos guardan sus latidos localmente y los envían al reconectarse. Cuenta la hora del **teléfono**, no la hora de llegada.
- Antes de avisar al testigo, primero se le avisa al participante ("tu app no ha reportado en 8 h, ábrela").
- Los datos **no se pierden** con la laptop apagada: el teléfono los guarda y los sube después (`sync_cursor`).

### 3.3 Seguridad (son datos de salud mental de personas reales)

- **Disco cifrado** (LUKS) desde la instalación.
- SSH solo con llave, sin contraseña; sin acceso de root por SSH.
- Firewall (`ufw`) cerrado salvo lo necesario; con túnel no hace falta abrir nada.
- Actualizaciones de seguridad automáticas (`unattended-upgrades`).
- **Respaldos 3-2-1:** 3 copias, en 2 medios distintos, 1 fuera de casa (cifrada).
- El panel de Grafana **no** es público. Si se quiere un contador público ("X personas apoyan el proyecto"), que muestre solo totales y viva en una página aparte.
- **Preguntar a la facultad o al comité de ética** si permiten guardar datos de participantes en un equipo personal. Algunas universidades exigen almacenamiento institucional. Hay que saberlo antes del estudio formal.

### 3.4 La laptop en sí

- Revisar el estado del disco (SMART). Si es un disco duro viejo, cambiarlo por un SSD.
- **Revisar que la batería no esté hinchada.** Una laptop vieja conectada 24/7 con la batería dañada es un riesgo de incendio. Si la BIOS lo permite, limitar la carga al 60–80 %.
- Configurar que **no se suspenda al cerrar la tapa** (`HandleLidSwitch=ignore` en `logind.conf`).
- Lugar ventilado, nada encima.

## 4. Panel en tiempo real (primeras gráficas)

- Participantes **activos** (latido en las últimas 24 h) / inscritos / abandonaron.
- Día del estudio en que va cada participante y en qué fase está.
- Rupturas y prórrogas por día (total, sin identificar a nadie).
- Salud técnica: teléfonos con el servicio detenido, retraso promedio de los latidos (sobre todo Huawei).
- Tasa de respuesta a las preguntas de ánimo (detecta la fatiga a tiempo).
- Alertas en "modo sombra" con 2, 4, 8 y 12 h sin latido, para elegir el umbral (ver [esquema-datos.md](esquema-datos.md), sección 6).

## 5. Lo que ya se hizo: la base

Lo que sirve igual para el homelab y para el servidor de la tesis.

### 5.1 La laptop (revisada el 2026-12-02)

| | |
|---|---|
| Modelo | Acer Aspire ES1-431 (N15Q5), fabricada en enero de 2016 |
| Procesador | Intel Celeron N3050 (2 núcleos, 1.6 GHz): modesto, pero gasta muy poca luz |
| RAM | 4 GB |
| Disco | Disco duro (HDD) de 1 TB, Seagate ST1000LM024 (de los que giran) |
| Batería | Por fuera se ve bien (no está hinchada). Le queda el **88 %** de su capacidad original (2.21 de 2.50 Ah) |
| BIOS | InsydeH2O V1.13, **sin contraseñas**. Modo UEFI y Secure Boot encendido |

No se apuntan números de serie: el repositorio es público.

### 5.2 Instalación de Debian (2026-12-02 y 03)

- **Sistema:** Debian 13.8 "trixie" (estable), imagen *netinst* de amd64. La huella SHA256 de la imagen se comparó con la que publica Debian antes de usarla.
- **USB de arranque:** grabada con Rufus 4.16 en modo DD.
- **Disco:** particionado guiado con **LVM dentro de LUKS** (todo el disco, todos los archivos en una partición, más swap). Windows se borró por completo; la contraseña olvidada de Windows no hizo falta.
- **Sin escritorio.** Solo "servidor SSH" y "utilidades estándar del sistema".
- **Secure Boot se dejó encendido:** Debian arranca con su programa firmado (*shim*).
- **root sin contraseña** (cuenta apagada). El usuario del autor administra con `sudo`.
- **No se participa** en la encuesta de uso de paquetes (*popularity-contest*).

### 5.3 Primeros pasos de seguridad (2026-12-03)

- **SSH solo con llave** (ed25519, creada en la PC del autor y protegida con una frase). Se apagaron la entrada con contraseña y la entrada de root (`/etc/ssh/sshd_config.d/10-seguridad.conf`). Se comprobó desde la PC que la laptop rechaza las contraseñas.
- **Actualizaciones automáticas** con `unattended-upgrades`, **sin reinicio automático** (ver la sección 5.7).
- **No se duerme al cerrar la tapa** (`HandleLidSwitch=ignore` en `/etc/systemd/logind.conf.d/tapa.conf`). Se comprobó con la tapa cerrada.
- **Firewall `ufw`:** todo lo que entra se niega, salvo SSH (puerto 22) y mDNS (puerto 5353) desde la red de la casa (IPv4). Se comprobó desde la PC: el 22 responde y el 80 está cerrado.
- **Se encuentra por nombre** (`<nombre>.local`, con `avahi-daemon`), porque la IP local puede cambiar. En la PC del autor, el atajo `ssh servidor` (archivo `~/.ssh/config`) usa ese nombre y fuerza IPv4.

### 5.4 Salud del disco (SMART, 2026-12-03)

- Resultado general: **PASSED**. **Cero** sectores dañados, reasignados o pendientes.
- 4 385 horas encendido (se usó poco), 32 °C (máximo histórico 47 °C).
- Ojo con **Load_Cycle_Count = 46 713** (veces que estaciona la aguja). Los discos de laptop aguantan unas 300 000 o más, pero encendido día y noche puede subir rápido: hay que vigilarlo.
- `smartd` quedó vigilando el disco en segundo plano.
- Veredicto: **sirve para el servidor**. Sigue en pie cambiarlo por un SSD algún día, y los respaldos son obligatorios de todas formas.

### 5.5 Docker (2026-12-03)

- **Docker** desde los paquetes de Debian (`docker.io` 26.1 y `docker-compose` 2.26), para que las actualizaciones automáticas también lo cuiden. Se usa siempre con `sudo` (no se agregó el usuario al grupo `docker`, porque eso equivale a ser root sin contraseña).
- Todos los servicios van en contenedores con `network_mode: host`: con la red normal de Docker, Docker se salta al firewall `ufw`. Con la red `host`, `ufw` sí vigila los puertos.
- Las actualizaciones automáticas **no** actualizan los contenedores: cada servicio se actualiza a mano (el comando de Jellyfin está en la sección 6.1).

### 5.6 Tailscale: acceso del autor desde fuera de casa (2026-12-04)

- Red privada de Tailscale con la cuenta del autor. Se instaló desde el repositorio oficial de Tailscale para trixie, con actualización automática (`tailscale set --auto-update`), porque las actualizaciones de Debian no cubren ese repositorio.
- **Sin caducidad de llave**, solo en el servidor (consola web → Machines → *Disable key expiry*), para no quedarse fuera estando lejos.
- Firewall: por la interfaz `tailscale0` solo entran **SSH (22)** y **Jellyfin (8096)**.
- Probado desde un teléfono Huawei **con datos móviles**: Tailscale y Jellyfin desde F-Droid, y el tráiler se reproduce.
- En Android, el nombre `michoserver` no se resolvió. Funciona con la **dirección `100.…`** del servidor, que no cambia (no se apunta aquí).
- En Huawei hay que dejar a Tailscale fuera de la gestión automática de batería; si no, avisa "MagicSock is not running" y se corta.

### 5.7 Cosas que conviene saber

- **Después de un apagón, la laptop se queda esperando la frase de cifrado.** Mientras nadie la escriba en la laptop, el servidor no funciona. Por eso no se reinicia sola con las actualizaciones. Así protege los datos; si molesta, más adelante se puede estudiar el desbloqueo remoto.
- **Arranque en las Acer:** la laptop no recordaba la entrada de arranque de Debian y se quedaba reiniciando. El programa *shim* mostró un menú y se eligió **"Always continue boot"**. Si algún día vuelve a pasar, la alternativa es indicarle a la BIOS que confíe en el archivo de arranque de Debian (*Security → Select an UEFI file as trusted for executing*).
- **Al grabar la USB, Rufus fallaba** con "otro proceso lo está usando". La causa era un programa de la PC que revisa los discos todo el tiempo. Se resolvió cerrándolo mientras se grababa la USB. La memoria SanDisk Cruzer trae además un "CD" de fábrica (U3), inofensivo.
- **La IP local de la laptop la reparte el módem** y puede cambiar. No se apunta aquí.
- **El internet de la casa es Starlink.** Eso significa:
  - Su módem **no permite reservar una IP fija** ni elegir el rango que reparte. Por eso se usa el nombre `.local` (mDNS) en vez de una IP fija.
  - Comparte la IP pública entre clientes (**CGNAT**): abrir puertos no funcionaría. Confirma que hace falta un **túnel** (sección 3.1).
  - Da direcciones **IPv6 públicas** a cada aparato. El firewall las tiene cerradas; se comprobó que SSH por IPv6 no responde.
- **La laptop está conectada por WiFi.** Basta por ahora. Si se mueve a la sala con cable, hay que buscarle un lugar alto, firme y ventilado, a salvo de los gatos.

## 6. El homelab (servicios personales)

Servicios del autor y su familia, montados encima de la base. Si uno se rompe es una molestia, no una pérdida de datos de la tesis. Se pueden probar cosas sin miedo, mientras se respeten las reglas de la sección "Dos usos en una misma laptop".

### 6.1 Jellyfin y carpeta compartida (2026-12-03)

Primer servicio **personal** del autor (ver la idea 6 en [Ideas.md](../../Ideas.md)): su propio "Netflix" en casa. Va separado de lo que será el servidor de la tesis (ver la sección "Dos usos en una misma laptop").

- **Jellyfin** en lugar de Plex: gratis, de código abierto, sin cuenta en ninguna empresa y con aceleración por hardware sin pagar. Tiene app oficial para Roku.
- Receta (con Docker, ver la sección 5.5) en `/srv/jellyfin/compose.yaml`:

```yaml
services:
  jellyfin:
    image: jellyfin/jellyfin:latest
    container_name: jellyfin
    user: "<uid>:<gid>"          # el usuario del autor, no root
    network_mode: host           # así el firewall ufw sí lo vigila
    volumes:
      - /srv/jellyfin/config:/config
      - /srv/jellyfin/cache:/cache
      - /srv/media:/media:ro     # los videos, solo lectura
    restart: unless-stopped      # arranca solo al encender
```

- Videos en `/srv/media/peliculas` y `/srv/media/series`. Se copian desde la PC arrastrándolos a la carpeta compartida (ver abajo) o con `scp`.
- Firewall: puertos **8096/tcp** (la página) y **7359/udp** (para que las apps lo encuentren), solo desde la red de la casa.
- Probado con un tráiler (MP4, H.264 + AAC): se ve en el navegador de la PC y en un **Roku Express**. En el Roku al principio se detenía en el segundo 0, y se arregló con un ajuste en la app.
- **Ojo:** las actualizaciones automáticas **no** actualizan los contenedores. Para actualizar Jellyfin: `cd /srv/jellyfin && sudo docker compose pull && sudo docker compose up -d`.

#### Carpeta compartida (Samba)

- `/srv/media` se comparte como `\\<nombre>.local\media`. En la PC del autor aparece como la unidad **M:**.
- Solo entra el usuario del autor, con una contraseña propia de Samba (`smbpasswd`). Ahí puede copiar y borrar; Jellyfin sigue leyendo en solo lectura.
- Se apagó `nmbd` (una parte vieja de Samba que no hace falta): una puerta menos.
- Firewall: puerto **445/tcp**, solo desde la red de la casa.

### 6.2 Nodo de salida de Tailscale (2026-12-04)

Tailscale es parte de la base (sección 5.6); el nodo de salida es un extra del homelab.

- El nodo de salida (*exit node*): el teléfono puede navegar por internet a través de la laptop, por ejemplo en un WiFi público. Se activó el reenvío de tráfico (`/etc/sysctl.d/99-tailscale.conf` con `net.ipv4.ip_forward = 1` y `net.ipv6.conf.all.forwarding = 1`), se ofreció con `tailscale set --advertise-exit-node` y se aprobó en la consola (Machines → *Edit route settings* → *Use as exit node*). En el teléfono se elige en *Exit node* y se apaga al volver a casa. Probado en casa: el tráfico pasa por `tailscale0` y `ufw` no estorbó.
  - Ojo: en la app de Android, *Run as exit node* convierte al **teléfono** en nodo de salida. Debe quedar apagado.
  - **En casa debe estar en *None*.** Si se queda puesto, todo lo que se navega da la vuelta por la tarjeta WiFi vieja de la laptop y el internet se siente lento (pasó el 2026-12-09).

### 6.3 AdGuard Home: bloqueo de anuncios por Tailscale (2026-12-05)

- **AdGuard Home** en Docker (`/srv/adguard/compose.yaml`), con red `host` y `restart: unless-stopped`, igual que Jellyfin. Corre como root dentro del contenedor porque necesita el puerto 53.
- Panel en el puerto **3000**, abierto solo para la red de la casa. El DNS (puerto **53**) solo se abre por `tailscale0`.
- Solo lo usan los aparatos con Tailscale: consola de Tailscale → DNS → *Global nameservers* → la dirección `100.…` del servidor, con *Use with exit node* y *Override DNS servers* prendidos.
- El servidor **no** usa a AdGuard (`tailscale set --accept-dns=false`): si AdGuard falla, la laptop sigue teniendo internet.
- **No se puso en el módem de Starlink**, aunque tiene la opción *Custom DNS*: la laptop no tiene IP fija y, después de un apagón, espera la frase de cifrado. En los dos casos toda la casa se quedaría sin internet.
- Si con Tailscale prendido el teléfono "no tiene internet", lo más probable es que la laptop esté apagada: se apaga Tailscale y listo.
- La alerta **"DNS unavailable"** de la app de Tailscale se puede quedar pegada después de apagar Tailscale. Se borra apagándolo y prendiéndolo. Para descartar el servidor: `tailscale ping <teléfono>` y `docker exec adguard nslookup google.com <dirección 100.… del servidor>`.
- **Caché optimista** encendida (Configuración → Configuración DNS): contesta al instante lo que ya conoce. Sin ella, algunas consultas tardaban unos 300 ms.
- La alerta **"Network map response timeout"** en el teléfono significa que no alcanzó los servidores de Tailscale en internet. No es el servidor; se quitó reiniciando la app.
- Primera prueba: un tercio de las consultas del teléfono eran anuncios o rastreadores. Si alguna app falla, se desbloquea su dominio en el *Registro de consultas*.

### 6.4 Uptime Kuma: avisos si algo se cae (2026-12-09)

**Uptime Kuma** revisa cada minuto que los servicios contesten, y avisa por **Telegram** cuando uno se cae y cuando vuelve.

- Receta en `/srv/uptime-kuma/compose.yaml`:

```yaml
services:
  uptime-kuma:
    image: louislam/uptime-kuma:2-rootless
    container_name: uptime-kuma
    user: "<uid>:<gid>"          # el usuario del autor, no root
    network_mode: host           # así el firewall ufw sí lo vigila
    volumes:
      - /srv/uptime-kuma/data:/app/data
    restart: unless-stopped
```

- Panel en el puerto **3001**, abierto solo para la red de la casa. Base de datos SQLite.
- Tres monitores, con 3 reintentos para no dar falsas alarmas:

| Monitor | Cómo revisa | Qué comprueba |
|---|---|---|
| Jellyfin | HTTP a `http://localhost:8096/health` | Que Jellyfin conteste |
| AdGuard (DNS) | Le pregunta `google.com` a `127.0.0.1`, puerto 53 | Que de verdad resuelva nombres, no solo que esté encendido |
| Syncthing | HTTP a `http://localhost:8384/rest/noauth/health` | Que Syncthing conteste |

- Los avisos los manda un bot propio (creado con **@BotFather**), configurado en Ajustes → Notificaciones. El token **no** se guarda en este repositorio.
- Probado: con `sudo docker stop jellyfin` llegó el aviso de caída al teléfono, y con `sudo docker start jellyfin`, el de recuperación.
- **Límite:** vive dentro de la laptop. Si la laptop se apaga o se queda sin internet, no puede avisar.
- Para actualizarlo: `cd /srv/uptime-kuma && sudo docker compose pull && sudo docker compose up -d`.

### 6.5 Diun: avisos de versiones nuevas (2026-12-09)

**Diun** revisa cada 6 horas si salió una versión nueva de los programas que corren en Docker, y avisa por el mismo bot de Telegram. **No actualiza nada solo.**

- Vive en `/srv/diun/`: la receta (`compose.yaml`), la lista de qué revisar (`imagenes.yml`) y `telegram.env`, con el token y el Chat ID (permisos `600`; **no** va al repositorio).

```yaml
services:
  diun:
    image: crazymax/diun:latest
    container_name: diun
    command: serve
    environment:
      TZ: America/Mexico_City
      DIUN_WATCH_SCHEDULE: "0 */6 * * *"     # cada 6 horas
      DIUN_PROVIDERS_FILE_FILENAME: /imagenes.yml
    env_file: telegram.env
    volumes:
      - ./data:/data
      - ./imagenes.yml:/imagenes.yml:ro
    restart: unless-stopped
```

```yaml
# imagenes.yml
- name: jellyfin/jellyfin:latest
- name: adguard/adguardhome:latest
- name: louislam/uptime-kuma:2-rootless
- name: crazymax/diun:latest
- name: syncthing/syncthing:latest
```

- No abre ningún puerto.
- **No se le dio acceso a Docker** (`docker.sock`), como hacen muchas guías, porque equivale a ser root. A cambio, **cada servicio nuevo hay que agregarlo a `imagenes.yml`** y reiniciar con `sudo docker restart diun`.
- Probado con `sudo docker exec diun diun notif test`: el aviso llegó al teléfono.
- Cuando avise: `cd /srv/<servicio> && sudo docker compose pull && sudo docker compose up -d`.

### 6.6 Syncthing: la misma carpeta en todos los aparatos (2026-12-09)

**Syncthing** mantiene una carpeta igual en el servidor, la PC y el teléfono, sin pasar por la nube de nadie. **No es un respaldo:** lo que se borra en un aparato se borra en todos.

- Receta en `/srv/syncthing/compose.yaml`:

```yaml
services:
  syncthing:
    image: syncthing/syncthing:latest
    container_name: syncthing
    environment:
      PUID: <uid>                  # el usuario del autor, no root
      PGID: <gid>
      STGUIADDRESS: 0.0.0.0:8384   # para abrir el panel desde la PC
    network_mode: host
    volumes:
      - /srv/syncthing/data:/var/syncthing
    restart: unless-stopped
```

- Panel en el puerto **8384**, con usuario y contraseña, abierto solo para la red de la casa.
- Firewall: **22000** (sincronizar) desde la casa y por `tailscale0`; **21027/udp** (encontrarse) solo desde la casa.
- En la PC se usa **SyncTrayzor v2** y en el teléfono, **Syncthing-Fork** (F-Droid).
- Los archivos quedan en `/srv/syncthing/data/`. La primera carpeta compartida es `Sincronizado`.
- Probado: un archivo creado en la PC llegó al servidor y al teléfono.
- **Los datos de la tesis nunca van en una carpeta sincronizada.**
- Para actualizarlo: `cd /srv/syncthing && sudo docker compose pull && sudo docker compose up -d`.

## 7. Pendientes

### 7.1 La base y el servidor de la tesis

- [x] Revisar la laptop: modelo, RAM, disco, estado de la batería. (2026-12-02)
- [x] Instalar Debian con disco cifrado. (2026-12-03)
- [x] SSH solo con llave, actualizaciones automáticas y tapa sin suspender. (2026-12-03)
- [ ] Preguntar a la facultad dónde se pueden guardar los datos del estudio.
- [x] ~~Apartar una IP fija en el módem~~ → el módem de Starlink no lo permite. En su lugar, se encuentra por nombre con mDNS. (2026-12-03)
- [x] Revisar la salud del disco duro (SMART): sano. (2026-12-03)
- [x] Firewall (`ufw`). (2026-12-03)
- [ ] Vigilar Load_Cycle_Count del disco. Si sube muy rápido, ajustar su ahorro de energía (`hdparm -B`).
- [ ] Ubicación definitiva de la laptop (¿sala con cable?), a salvo de los gatos.
  - Ya se probó el cable (2026-12-04): la tarjeta es una Realtek RTL8411b Gigabit (`enp3s0f1`), con su firmware instalado, y enlazó a **1000 Mb/s Full** con el cable y el puerto del router de la PC. Al moverla, falta decirle a Debian que use el cable (`/etc/network/interfaces`). Ojo: este driver solo responde a `ethtool` con la tarjeta encendida (`ip link set enp3s0f1 up`).
- [x] Instalar Docker. (2026-12-03)
- [x] Acceso privado desde fuera de casa con Tailscale (SSH y Jellyfin). (2026-12-04)
- [ ] Elegir cómo llegan los teléfonos de los participantes: Tailscale Funnel o Cloudflare Tunnel (con dominio).
- [ ] Caddy (proxy inverso), cuando exista la API de la tesis.
- [ ] PostgreSQL, API y Grafana.
- [ ] Respaldos 3-2-1.
- [ ] Prueba: apagar la laptop 2 h y verificar que no llegan alertas falsas y que no se pierden datos.
- [ ] Confirmar las reglas de convivencia entre el homelab y la tesis (sección "Dos usos en una misma laptop").

### 7.2 El homelab

- [x] ~~Decidir si la laptop también da servicios personales~~ → sí, empezando por Jellyfin. (2026-12-03)
- [x] Jellyfin: una forma cómoda de pasar videos desde la PC → carpeta compartida con Samba. (2026-12-03)
- [x] Nodo de salida de Tailscale (probado en casa). (2026-12-04)
  - [ ] Probarlo fuera de casa: con el nodo prendido, ipinfo.io debe decir Starlink / SpaceX.
- [x] AdGuard Home para los aparatos con Tailscale. (2026-12-05)
- [x] Uptime Kuma con avisos por Telegram. (2026-12-09)
- [x] Diun: avisar cuando haya versión nueva de un contenedor. (2026-12-09)
- [x] Syncthing entre el servidor, la PC y el teléfono. (2026-12-09)
- [x] Agregar Syncthing a la lista de Diun y a Uptime Kuma. (2026-12-09)
- [ ] Jellyfin: crear usuarios para la familia (sin permisos de administrador).
- [ ] Jellyfin: probar la aceleración por hardware del procesador (solo hace falta si algún video se tiene que convertir).
- [x] ~~Revisar de vez en cuando si hay versión nueva de Jellyfin~~ → ahora avisa Diun. (2026-12-09)
