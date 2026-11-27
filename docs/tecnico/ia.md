# Inteligencia artificial (componente secundario)

> **Estado:** 🟡 Borrador — es la parte más lejana del proyecto; no hace falta entenderla a fondo todavía.

La IA **no** es el centro de la tesis. Primero hay que tener datos, y para eso existe la versión recolectora de la app.

---

## 1. Qué se quiere predecir (elegir 1 o 2)

- **a) ¿Esta sesión durará más de 45 min?** (detectar el doomscrolling a tiempo)
- **b) ¿Esta noche se romperá el horario de bloqueo?**
- c) ¿Abrirá redes sociales en la próxima hora?

Recomendación: **a + b**. La b) solo se puede entrenar cuando ya haya horarios de bloqueo (versión 0.2).

Las respuestas correctas (etiquetas) salen solas de los registros: no hay que etiquetar nada a mano.

## 2. Cuántos datos hacen falta

| Participantes | ¿Qué se puede hacer? |
|---|---|
| 1 | Nada útil: el modelo memoriza en vez de aprender (sobreajuste) |
| 20–30 durante 4–8 semanas | Un modelo pequeño (GRU o LSTM) |
| 50 o más | Personalizar por usuario |

## 3. Cómo se valida

- Siempre contra un **modelo simple** (regresión logística, XGBoost). Si gana el simple, también es un resultado válido.
- **Dejando fuera a una persona completa** (*leave-one-user-out*): se entrena con todos menos uno y se prueba con ese. Así se sabe si funciona con gente nueva.

## 4. Cómo se usa en la app

- Solo **sugerencias**: "los viernes sueles desvelarte, ¿activo el bloqueo a las 11:30?". El usuario acepta o rechaza, y eso se registra.
- **Arranque en frío:** una persona nueva empieza solo con reglas; el modelo se activa tras 1–2 semanas de datos.

## 5. Alcance realista

- **Para la tesis:** entrenar y evaluar en la computadora con los datos del estudio.
- **Extensión:** que el modelo corra dentro del teléfono (TensorFlow Lite) o aprendizaje federado.
- **Datasets públicos para preentrenar** (falta verificar disponibilidad y licencia): LSApp y StudentLife (Dartmouth).
