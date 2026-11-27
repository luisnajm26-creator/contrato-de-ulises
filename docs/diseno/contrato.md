# Cómo funciona el contrato

> **Estado:** 🟡 Borrador — propuesta inicial; los números son ejemplos y se ajustarán con la encuesta y el piloto.

---

## 1. Principios de diseño

1. **El usuario escribe el contrato:** qué apps, cuánto tiempo, a qué horas, y un **mensaje para su yo futuro** que verá al intentar romperlo.
2. **Niveles opcionales, con progreso tipo videojuego.** Quien los activa empieza con más restricciones y las libera con días cumplidos. Quien no, mantiene un contrato fijo. **Cada quien escoge sus cadenas.**
3. **Reglas transparentes.** Los niveles suben y bajan con reglas que el usuario entiende. La inteligencia artificial solo **sugiere**; nunca quita libertad por su cuenta.
4. **Fricción en vez de bloqueo total.** Ej.: "Vas a abrir TikTok a la 1 am. Espera 30 segundos y escribe por qué."
5. **Testigo opcional:** una persona de confianza que **solo** recibe un aviso si se rompe el contrato. No ve mensajes, historial ni tiempos. Esa es la diferencia entre un contrato y un espionaje.
6. **Renegociación semanal**, para que el contrato nunca sea imposible de cumplir.
7. **Nunca se bloquea:** llamadas, mapas, tareas escolares y apps de emergencia.
8. **No ser invasiva:** gastar la menor batería y memoria posible (se mide).
9. **Complementa, no reemplaza**, la relación con la familia o la persona de apoyo, ni la ayuda profesional.
10. **Honestidad sobre la libertad.** Mientras el contrato está vigente, la app **sí** limita lo que el usuario puede hacer, y no se esconde: lo dice claramente. Esa libertad la cede el propio usuario, con la cabeza fría, por un bien que él eligió. Libertad para entrar y salir del contrato; firmeza dentro de él.
11. **No satanizar.** Ninguna app ni ningún contenido es "malo" por sí mismo, y la app nunca juzga ni avergüenza al usuario. Solo ayuda a que el uso coincida con lo que él quiere.

## 2. El recorrido, paso a paso

```mermaid
flowchart TD
    A["El usuario abre una app limitada"] --> B{"¿Está dentro de su límite<br/>y fuera del horario de bloqueo?"}
    B -- Sí --> C["La usa normalmente"]
    B -- No --> D["Aparece la fricción<br/>(pregunta, su propio mensaje, espera)"]
    D --> E{"¿Qué decide?"}
    E -- "Se va" --> F["Cumplió ✔"]
    E -- "Pide más tiempo" --> G{"¿Le quedan prórrogas hoy?"}
    G -- Sí --> H["Prórroga: unos minutos más<br/>(se rompe la racha)"]
    G -- No --> I["Ruptura del contrato<br/>(se avisa al testigo, si hay)"]
    E -- "Emergencia" --> J["Desbloqueo corto<br/>(queda registrado)"]
```

## 3. Niveles (opcionales)

Al escribir su contrato, el usuario elige:
- **Con niveles:** empieza estricto y gana libertad con los días cumplidos (tabla de abajo).
- **Sin niveles:** sus límites se quedan fijos hasta que él los cambie en la renegociación semanal.

Para el estudio se registra qué eligió cada quien. Ojo: quien elige niveles quizá ya está más motivado, así que comparar a los dos grupos no prueba que los niveles funcionen (se reporta solo como dato descriptivo).

| Nivel | Ejemplo de reglas | Fricción | Cómo se sube |
|---|---|---|---|
| 1 · Mástil | Redes 1 h/día · bloqueo de 00:00 a 07:00 | Fuerte (espera + escribir por qué) | 7 días seguidos cumplidos |
| 2 · Remo | Redes 1 h 30/día · bloqueo desde 00:30 | Media (pregunta + espera) | 7 días seguidos cumplidos |
| 3 · Vela | Redes 2 h/día · bloqueo desde 01:00 | Ligera (pregunta que cambia) | 14 días cumplidos |
| 4 · Puerto | El usuario mantiene sus propios límites | Solo recordatorios | Nivel de mantenimiento |

Los valores concretos los elige el usuario. La tabla solo fija la **forma**: cada nivel libera una cosa.

- **Bajar de nivel:** 2 rupturas en la misma semana → baja un nivel (máximo uno por semana).
- **Racha visible:** días cumplidos, cuánto falta para el siguiente nivel y qué libertad se gana.

```mermaid
stateDiagram-v2
    direction LR
    Mastil: 1 · Mástil
    Remo: 2 · Remo
    Vela: 3 · Vela
    Puerto: 4 · Puerto
    [*] --> Mastil
    Mastil --> Remo: 7 días cumplidos
    Remo --> Vela: 7 días cumplidos
    Vela --> Puerto: 14 días cumplidos
    Remo --> Mastil: 2 rupturas en una semana
    Vela --> Remo: 2 rupturas en una semana
    Puerto --> Vela: 2 rupturas en una semana
```

## 4. Prórroga y ruptura

- **Prórroga:** al llegar al límite, el usuario completa la fricción y gana minutos extra. Hay un máximo diario (ej. 2) y cada una da menos tiempo (15 → 10 → 5 min). No avisa al testigo, pero rompe la racha.
- **Ruptura:** agotar las prórrogas y seguir, quitarle permisos a la app, forzar su cierre o desinstalarla. **Solo esto avisa al testigo.**
- La desinstalación no se puede detectar desde el teléfono. Se detecta en el servidor: si el teléfono deja de enviar su "latido" durante varias horas, se avisa al testigo de que el contrato dejó de reportar.

## 5. Fricción escalonada

Cada intento en el mismo día cuesta un poco más:

| Intento | Qué pasa |
|---|---|
| 1° | Una pregunta de reflexión que cambia cada vez |
| 2° | El mensaje que el usuario se escribió + espera de 10–30 s |
| 3° | Escribir con sus palabras por qué quiere entrar |
| 4° | Respiración breve, un poema o una micro-lección |

El nivel 1 empieza directamente en el intento 2.

Tipos de pregunta que van rotando:
- **Intención:** "¿Qué esperas encontrar ahora mismo?"
- **Emoción:** "¿Cómo te sientes en este momento, del 1 al 5?"
- **Consecuencia:** "Hoy llevas 2 h 40 min. Eso equivale a 2 capítulos de un libro."
- **Alternativa:** "¿Te gustaría caminar 5 minutos en lugar de esto?"
- **Recuerdo:** "La última vez que entraste a esta hora, dijiste que te sentiste peor después."

## 6. Renegociación semanal

- Una vez por semana, en una "hora fría" que elige el usuario (ej. domingo por la mañana), se revisa el contrato.
- **Endurecerlo** aplica de inmediato. **Aflojarlo** tarda 24 h en aplicarse: no se negocia con las sirenas cantando.
- Nunca se puede renegociar durante un bloqueo.

## 7. Botón de emergencia

Siempre disponible. Desbloquea por poco tiempo, queda registrado y no cuenta como ruptura si se usa con moderación. Incluye un acceso directo a la Línea de la Vida (800 911 2000).

## 8. Pendientes

- [ ] Ajustar los números (límites, días, prórrogas) con la encuesta y el piloto.
- [ ] Definir qué cuenta como "usar con moderación" el botón de emergencia.
- [ ] Escribir el banco de preguntas de reflexión.
