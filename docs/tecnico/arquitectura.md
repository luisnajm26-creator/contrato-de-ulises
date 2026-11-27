# Arquitectura

> **Estado:** 🟡 Borrador — decisiones técnicas iniciales; se confirmarán con la prueba técnica en Huawei.

---

## 1. Vista general

```mermaid
flowchart LR
    subgraph Tel["📱 Teléfono Android"]
        S["Servicio nativo<br/>(detecta qué app está abierta,<br/>muestra la fricción)"]
        DB[("SQLite<br/>registros")]
        UI["Interfaz en React<br/>(contrato, niveles, reportes)"]
        S --> DB
        UI <-->|plugin| DB
    end
    subgraph Srv["💻 Servidor (laptop con Linux)"]
        API["API"]
        PG[("PostgreSQL")]
        GF["Panel Grafana"]
        AV["Avisos"]
        API --> PG --> GF
        API --> AV
    end
    DB -->|"latido + datos seudonimizados<br/>(HTTPS, vía túnel)"| API
    AV -->|"solo si hay ruptura"| T["👤 Testigo<br/>(correo o Telegram)"]
```

## 2. Teléfono

**Android primero**, con el mismo stack de Mitzi: React + TypeScript + Vite + Capacitor.

- **La parte nativa es grande.** El servicio que detecta la app abierta, la pantalla de fricción y el registro tienen que funcionar **aunque la app esté cerrada**, cuando no existe la interfaz web. Por eso:
  - El servicio y la pantalla de fricción se escriben en código nativo (Java o Kotlin).
  - Los registros van a **SQLite nativo** (con Room), no a Dexie/IndexedDB: el servicio no puede escribir en la base de datos de la interfaz web.
  - React se usa para escribir el contrato, ver niveles, reportes y configuración. Lee los datos a través del plugin.
- **Cómo se mide el uso:** `UsageStatsManager` para totales; `AccessibilityService` (reacciona a eventos, gasta poca batería) para saber qué app está al frente. Nunca consultar cada segundo.

## 3. Huawei

- EMUI / HarmonyOS 4.x cierra los servicios en segundo plano de forma agresiva. Hay que guiar al usuario para quitar la optimización de batería y poner el "Inicio de apps" en manual.
- Sin servicios de Google no hay Firebase: los avisos al testigo salen **desde el servidor** por correo o Telegram, así que el testigo no necesita instalar nada.
- HarmonyOS NEXT queda fuera: no ejecuta apps de Android.

## 4. Servidor

Laptop propia con Linux. Detalle y riesgos: [servidor.md](servidor.md).

## 5. Descartado para la tesis

- **Device Owner:** da mucho control, pero requiere resetear el teléfono.
- **VpnService:** choca con la VPN del usuario. Quizá en el futuro, para bloquear redes en el navegador.

## 6. Trabajo futuro

- **iOS:** la API de Screen Time es muy limitada y los datos no pueden salir del teléfono.
- **Windows:** un servicio que vigile procesos y sitios, con una cuenta sin permisos de administrador.
- **Consolas y TV:** filtrado de DNS desde el router (NextDNS, Pi-hole).
