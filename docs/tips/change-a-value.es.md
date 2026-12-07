---
sources:
  - easyOSC/Controls/NumberDrag.cs
checked: c8d15ec5
---

!!! tip "Consejo"
    Un gesto o un atajo que vale la pena conocer. Todo está en la [documentación](../index.md).

# Cambiar un valor deslizando

![A number dragged in an EDIT window](../images/es/tips/change-a-value.webp){ .phone-shot }

En una [ventana EDIT](../layouts/edit-window.md), cualquier número (MIN, MAX, PREDETERMINADO, un canal, un paso) se puede
cambiar sin el teclado numérico:

1. **Mantén presionado** el número, sin moverte, un momento.
2. **Desliza**: a la derecha o hacia arriba suma, a la izquierda o hacia abajo resta.

Lento, se mueve un paso a la vez (el paso de su último dígito: 1, 0.1, 0.01...); más rápido, los pasos crecen. Un número
con un rango va de un extremo al otro a lo ancho de toda la ventana. Un toque sigue abriendo el teclado numérico para
escribirlo; un deslizamiento que empieza de inmediato sigue desplazando la ventana.
