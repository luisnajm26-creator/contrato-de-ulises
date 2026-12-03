# Hoja de ruta

> **Estado:** 🔵 Vivo — es el plan del proyecto. Cada paso terminado se marca con `[x]` y la barra de progreso se recalcula con `node scripts/progreso.mjs`.

**Cómo leer esto:**
- El proyecto se divide en **fases** (grandes etapas), cada fase en **metas** y cada meta en **pasos** pequeños.
- **Se trabaja una meta a la vez.** No se empieza la siguiente hasta terminar la actual.
- Las fases lejanas están poco detalladas a propósito: **se detallan al llegar a ellas**, con lo aprendido hasta ese momento.
- Las fechas son **tentativas**. Se ajustan con el asesor, sin culpa: ir lento es parte del plan.
- **Revisiones:** cuando el autor lee un documento, se marca su paso y se anota su opinión en [docs/revisiones.md](docs/revisiones.md). Si el documento cambia después, el paso **se reabre** (`[ ]` + *reabierto AAAA-MM-DD: motivo*) y se vuelve a leer.
- **La hoja de ruta es del autor:** sus propias dudas, pasos o cambios se agregan aquí cuando quiera.
- **La ética no es una fase:** se revisa en cada una ([docs/etica.md](docs/etica.md)).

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

<sub>Calculado con `node scripts/progreso.mjs`.</sub>
<!-- progreso:fin -->

```mermaid
gantt
    title Fases del proyecto (fechas tentativas)
    dateFormat YYYY-MM-DD
    axisFormat %b %Y
    section Base
    0 Orden y base                 :f0, 2026-11-01, 2026-12-31
    section Investigación
    1 Fundamentos                  :f1, 2027-01-01, 2027-02-28
    2 Escuchar a las personas      :f2, 2027-02-15, 2027-04-30
    3 Diseño                       :f3, 2027-04-15, 2027-05-31
    section Construcción
    4 App recolectora (v0.1)       :f4, 2027-05-15, 2027-07-31
    5 Contrato (v0.2) y piloto     :f5, 2027-07-15, 2027-09-15
    section Evaluación
    6 Estudio formal               :f6, 2027-09-01, 2027-11-15
    7 Análisis y modelo            :f7, 2027-11-01, 2027-12-31
    section Cierre
    8 Escritura y defensa          :f8, 2028-01-01, 2028-03-31
```

> ⚠️ A este ritmo el proyecto termina hacia **inicios de 2028**, no en octubre de 2027. Hay que confirmar con la facultad cuál es la fecha límite real (paso 0.3) y ajustar.

---

## Fase 0 — Orden y base

**Objetivo:** tener todo ordenado y entender cada concepto antes de seguir.
**Fechas tentativas:** noviembre – diciembre de 2026.

### Meta 0.1 · Repositorio en orden
- [x] Crear la carpeta del proyecto (2026-10-17)
- [x] Reunir las ideas iniciales en documentos (2026-10-17 a 2026-11-27)
- [x] Organizar los documentos en carpetas: investigación, diseño, técnico (2026-11-27)
- [x] Crear la hoja de ruta, la bitácora, el glosario y la barra de progreso (2026-11-27)
- [x] Publicar el repositorio en GitHub (público, licencia MIT) (2026-11-27)
- [x] Leer la portada (README) y confirmar que explica bien la tesis (2026-11-27, ver [revisiones](docs/revisiones.md))
- [ ] Releer las secciones nuevas de la portada: "Lo que esta app es, y lo que no es" y "Ética"

### Meta 0.2 · Entender los conceptos (sin prisa)
- [ ] Leer el glosario y marcar con ❓ lo que no quede claro
- [ ] Repasar los conceptos marcados con ❓ hasta entenderlos
- [ ] Revisar y aprobar el [planteamiento](docs/investigacion/planteamiento.md)
- [ ] Revisar y aprobar [cómo funciona el contrato](docs/diseno/contrato.md)
- [ ] Revisar y aprobar la [metodología](docs/investigacion/metodologia.md)
- [ ] Revisar y aprobar el [diseño del estudio](docs/investigacion/estudio.md)
- [ ] Revisar y aprobar [ética](docs/etica.md)
- [ ] Leer por encima la parte técnica (arquitectura, datos, servidor, IA) sin necesidad de dominarla todavía

### Meta 0.3 · Confirmar las reglas del juego
- [x] Decidir el público: todo público; el estudio empieza con personas adultas (2026-11-27)
- [ ] Averiguar la fecha límite real para presentar la tesis
- [ ] Averiguar los requisitos de titulación por tesis en la UAEH (formato, extensión, trámites)
- [ ] Ajustar las fechas de esta hoja de ruta con esa información

---

## Fase 1 — Fundamentos de la investigación

**Objetivo:** tener asesor, conocer lo que ya se sabe del tema y escribir el protocolo.
**Fechas tentativas:** enero – febrero de 2027.

### Meta 1.1 · Asesor
- [ ] Hacer una lista de profesores posibles (interacción humano-computadora, apps móviles, datos)
- [ ] Preparar una presentación corta de la idea (1 página)
- [ ] Hablar con al menos 2 profesores
- [ ] Tener asesor confirmado

### Meta 1.2 · Lecturas
- [ ] Leer Grüning et al. (2023) y escribir su ficha
- [ ] Leer Hunt et al. (2018) y escribir su ficha
- [ ] Leer Allcott et al. (2020) y escribir su ficha
- [ ] Leer Gray et al. (2018) y escribir su ficha
- [ ] Leer Parry et al. (2021) y escribir su ficha
- [ ] Buscar 3 estudios recientes sobre apps de bienestar digital

### Meta 1.3 · Protocolo de tesis
- [ ] Planteamiento del problema
- [ ] Pregunta(s) de investigación definitivas
- [ ] Objetivo general y objetivos específicos
- [ ] Justificación
- [ ] Alcances y limitaciones
- [ ] Revisión del protocolo con el asesor

### Meta 1.4 · Ética (se sigue puliendo en todas las fases)
- [ ] Revisar con el asesor la postura ética del proyecto (no satanizar, solo hábitos, honestidad sobre la libertad)
- [ ] Averiguar qué pide el comité de ética de la UAEH y en qué momento
- [ ] Leer sobre la ética de los *nudges* y del diseño persuasivo
- [ ] Consultar con un psicólogo los riesgos (culpa, ansiedad, uso del testigo como control)
- [ ] Borrador del consentimiento informado
- [ ] Borrador del aviso de privacidad

---

## Fase 2 — Escuchar a las personas

**Objetivo:** saber qué necesita y qué piensa la gente antes de diseñar.
**Fechas tentativas:** febrero – abril de 2027. *(Se detalla al llegar.)*

### Meta 2.1 · Encuesta
- [ ] Adaptar el [borrador](docs/investigacion/encuesta-borrador.md) a público general
- [ ] Cambiar la escala Bergen por su versión validada en español
- [ ] Revisarla con el asesor (y con el comité de ética, si hace falta)
- [ ] Probarla con 3–4 personas y medir cuánto tardan
- [ ] Pasarla a Google Forms
- [ ] Difundirla y cerrarla
- [ ] Analizar los resultados

### Meta 2.2 · Entrevistas
- [ ] Escribir el guion de entrevista
- [ ] Entrevistar a 5–8 personas
- [ ] Entrevistar a 1–2 psicólogos
- [ ] Resumir lo aprendido

### Meta 2.3 · Conclusiones
- [ ] Escribir qué cambia en el diseño con lo aprendido

---

## Fase 3 — Diseño

**Objetivo:** saber exactamente qué se va a construir.
**Fechas tentativas:** abril – mayo de 2027. *(Se detalla al llegar.)*

- [ ] Lista de requisitos de la v0.1 y la v0.2
- [ ] Cerrar la mecánica del contrato (niveles, prórrogas, renegociación)
- [ ] Bocetos en papel de las pantallas principales
- [ ] Prototipo navegable y prueba con 3–5 personas

---

## Fase 4 — App recolectora (v0.1)

**Objetivo:** una app que registre el uso sin bloquear nada, y el servidor que recibe los datos.
**Fechas tentativas:** mayo – julio de 2027. *(Se detalla al llegar.)*

- [ ] Prueba técnica: ¿el servicio sobrevive una noche completa en el Huawei?
- [ ] Revisar el [esquema de datos](docs/tecnico/esquema-datos.md)
- [ ] Registro de uso en el teléfono
- [x] Instalar Debian en la laptop (adelantado) (2026-12-03, ver [servidor](docs/tecnico/servidor.md))
- [ ] Servidor en la laptop y sincronización
- [ ] Medir el consumo de batería

---

## Fase 5 — Contrato (v0.2) y piloto

**Objetivo:** el contrato funcionando y probado con una persona.
**Fechas tentativas:** julio – septiembre de 2027. *(Se detalla al llegar.)*

- [ ] Contrato, niveles y fricción
- [ ] Botón de emergencia y testigo
- [ ] Piloto de diseño (2–3 semanas)
- [ ] Ajustes del piloto

---

## Fase 6 — Estudio formal

**Fechas tentativas:** septiembre – noviembre de 2027. *(Se detalla al llegar.)*

- [ ] Aprobación ética
- [ ] Reclutar participantes
- [ ] Línea base (2 semanas)
- [ ] Contrato activo (4–6 semanas)

---

## Fase 7 — Análisis y modelo

**Fechas tentativas:** noviembre – diciembre de 2027. *(Se detalla al llegar.)*

- [ ] Análisis estadístico
- [ ] Modelo simple vs red neuronal

---

## Fase 8 — Escritura y defensa

**Fechas tentativas:** enero – marzo de 2028. *(Se detalla al llegar.)*

- [ ] Escribir la tesis
- [ ] Revisión del asesor
- [ ] Defensa
