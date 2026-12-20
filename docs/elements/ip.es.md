---
sources:
  - easyOSC/Views/EditControlPopup.Ip.cs
  - easyOSC/Lang/elements/ip.txt
checked: 2f9df336
---

# ![](../images/en/add/ip.png){ .add-icon } IP

<div class="element-top" markdown>
![El IP](../images/es/elements/ip.webp){ .element-shot }
[![Su ventana EDIT: AJUSTES VARIOS](../images/es/elements/ip-misc.webp){ .window-part }](../images/es/elements/ip-misc.webp)
</div>

Una dirección para varios botones [TCP](tcp.md): cámbiala aquí y cada botón que la sigue va a la nueva dirección. Un proyector
reemplazado, una matriz en otra red: un solo cambio en lugar de uno por botón. No envía nada.

## En el layout

Muestra su dirección. En juego, tocarlo no hace nada: la dirección se cambia en EDIT.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **DIRECCIÓN** | la dirección que toman los botones TCP. **ESCANEO DE RED** busca una máquina en las redes del teléfono; **GET** toma una de las direcciones de ⚙️ OSC y DMX. |
| **CAMBIA TAMBIÉN EL PUERTO** | el puerto que toman también |
| **BOTONES TCP DEL LAYOUT** | cada botón TCP del layout, sin marcar al principio. Marcado: toma esta dirección. **TODOS** los marca todos. |

## Qué botones lo siguen

![Su ventana EDIT: los botones TCP del layout](../images/es/elements/ip-edit.webp){ .phone-shot }

- márcalos en **BOTONES TCP DEL LAYOUT**;
- o, en la ventana del botón TCP, **AJUSTES VARIOS**: **EL ELEMENTO IP CAMBIA SU DIRECCIÓN**. Con varios IP en el layout, elige uno por su nombre;
- o, en EDIT, arrastra el botón TCP sobre el IP ([el consejo](../tips/drop-onto.md)).

Un botón que lo sigue muestra la dirección al pie; su propia dirección queda en gris, *Fijada por PROYECTORES* para un IP llamado
PROYECTORES. Ese IP quitado del layout: *Su elemento IP no está en este layout: conserva su propia dirección.*

La dirección se escribe en cada botón: el layout sigue funcionando en un easyOSC más antiguo, y un IP eliminado deja sus botones
en su última dirección.
