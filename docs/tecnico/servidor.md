# Servidor — laptop propia con Linux

> **Estado:** 🟡 Borrador — se revisará en la Fase 4, antes de montarlo.

Una laptop vieja funciona como servidor principal: recibe los datos del estudio, avisa a los testigos y muestra un panel en tiempo real.

**Ventajas:** gratis, se aprende mucho (vale como parte técnica de la tesis) y la batería funciona como un no-break ante apagones cortos.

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

## 5. Pendientes

- [ ] Revisar la laptop: modelo, RAM, disco, estado de la batería.
- [ ] Preguntar a la facultad dónde se pueden guardar los datos del estudio.
- [ ] Elegir túnel: Cloudflare Tunnel (con dominio) o Tailscale Funnel.
- [ ] Instalar Debian con disco cifrado y Docker.
- [ ] Prueba: apagar la laptop 2 h y verificar que no llegan alertas falsas y que no se pierden datos.
