---
sources:
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Controls/LayoutHostView.Groups.cs
  - easyOSC/Lang/elements/stack.txt
checked: 966406cc
---

!!! tip "Consejo"
    Un gesto o un atajo que vale la pena conocer. Todo está en la [documentación](../index.md).

# Soltar un elemento sobre un STACK, un IP o GROUPS

En **EDIT**, arrastra un elemento y suéltalo sobre otro: no hay ventana que abrir.

| Soltado sobre | Lo que pasa |
| --- | --- |
| un [STACK](../elements/stack.md) | el STACK se ilumina mientras lo sostienes encima; suelta y elige: **AGREGAR COMO REFERENCIA (se queda en la pestaña)** o **MOVER AL STACK (sale de la pestaña)** |
| un [IP](../elements/ip.md) | un botón [TCP](../elements/tcp.md) se une a su lista: ahora toma la dirección del IP |
| la zona de [GROUPS](../elements/groups.md) | el elemento se une al grupo que se muestra encima de la zona; arrastrado fuera, lo deja |

**↶** deshace lo que soltaste.
