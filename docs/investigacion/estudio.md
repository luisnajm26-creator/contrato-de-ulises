# Diseño del estudio

> **Estado:** 🟡 Borrador — se definirá con el asesor y con los resultados de la encuesta.

Cómo se va a comprobar si el contrato funciona.

---

## 1. Etapas

```mermaid
flowchart LR
    E["Encuesta y entrevistas<br/>(escuchar a la gente)"] --> P0["Piloto de diseño<br/>(encontrar fallos)"]
    P0 --> LB["Estudio formal:<br/>línea base<br/>(solo se registra)"]
    LB --> C["Estudio formal:<br/>contrato activo"]
    C --> A["Análisis"]
```

### Piloto de diseño (no se analiza)

- Con **una persona cercana** (un caso real de uso problemático), con su consentimiento y, si es menor de edad, el de sus padres.
- **Objetivo:** encontrar fallos de diseño y de estabilidad (Huawei, batería), no medir resultados. Hay sesgo por la cercanía, así que sus datos **no** entran en la tesis.
- Conviene que el testigo no sea el autor: así se separa el rol de desarrollador del de "vigilante".
- Duración: 2–3 semanas.

### Estudio formal

- **Participantes:** 20–30 personas adultas, reclutadas en parte con la encuesta. Hay que contar con que entre el 20 % y el 40 % abandone.
- **Diseño intra-sujeto** (cada persona se compara consigo misma):
  1. **Línea base (2 semanas):** la app solo registra, sin restricciones.
  2. **Contrato (4–6 semanas):** el contrato completo.
- **Sub-estudio de fricción:** durante el contrato, cada día se sortea si se muestra la fricción escalonada o un simple "¿estás seguro?". Así se compara con pocos participantes.
- **Evitar periodos atípicos** (vacaciones, fiestas de fin de año): el uso del celular cambia mucho.
- **Parámetros fijos** durante el estudio (ver [../tecnico/esquema-datos.md](../tecnico/esquema-datos.md), sección 1.6).

## 2. Qué se mide

| Tipo | Métrica |
|---|---|
| Uso (de los registros de la app) | Tiempo diario en redes · uso entre 00:00 y 06:00 · desbloqueos por día · sesiones de más de 45 min |
| Compromiso | Prórrogas · rupturas · días de racha · nivel alcanzado · abandono |
| Bienestar (lo que la persona responde) | Escala de bienestar al inicio y al final · escala Bergen de adicción a redes · ánimo breve tras algunas sesiones |
| Usabilidad | Escala SUS al final · entrevista corta |
| Rendimiento técnico | Batería que gasta la app · memoria · veces que el sistema la cierra (Huawei) |

## 3. Pendientes

- [ ] Elegir la escala de bienestar (validada en español).
- [ ] Confirmar duración y número de participantes con la encuesta (P43).
- [ ] Definir el análisis estadístico con el asesor.
