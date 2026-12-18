---
sources:
  - easyOSC/MainPage.xaml
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Lang/windows/main.txt
checked: d164d6d5
---

# Los layouts y EDIT

Un **layout** es una página de controles sobre una cuadrícula. Cada pestaña muestra uno. **EDIT**, arriba a la derecha,
pasa la pestaña que estás viendo al modo de edición; tócalo otra vez para tocar.

## Seleccionar

| Para | Haz |
| --- | --- |
| Seleccionar un elemento | tócalo |
| Seleccionar varios | dibuja un recuadro a su alrededor en una parte vacía de la cuadrícula, o toca **+** en la [barra de selección](edit-bar.md#the-selection-bar) y luego cada elemento |
| Quitar la selección | toca una parte vacía de la cuadrícula |
| Abrir la ventana de un elemento | haz doble clic en él |

## Mover y cambiar el tamaño

1. Selecciona el elemento.
2. Arrástralo a su nuevo lugar: se ajusta a la cuadrícula.
3. Arrastra una de las manijas de sus lados o de sus esquinas para cambiar su tamaño.

## La barra de edición

![The edit bar](../images/es/editors/edit-bar-strip.webp){ .bar-shot }

Siempre en pantalla en EDIT, abajo. **⌃** la sube arriba, **⌄** la regresa abajo.

| Botón | Hace |
| --- | --- |
| **+ AGREGAR…** | agrega un elemento: [el menú + AGREGAR](edit-bar.md#the-add-menu), la lista de [elementos](../elements/index.md) |
| **GUARDAR** | confirma que el layout está guardado: cada cambio se guarda en cuanto lo haces |
| **GUARDAR COMO…** | guarda una copia del layout con un nombre nuevo |
| **↶** | deshace el último cambio |

## La barra de selección { #the-selection-bar }

![The selection bar](../images/es/editors/selection-bar.webp){ .bar-shot }

Encima de la [barra de edición](edit-bar.md) mientras hay algo seleccionado.

| Botón | Hace |
| --- | --- |
| el nombre | el elemento seleccionado, o cuántos hay |
| **▢** | cuadrado o redondo; mantenlo presionado para [lo redondeado de las esquinas](../tips/rounded-corners.md) |
| **⊙** | encendido (lo predeterminado): el elemento conserva un dedo que empezó sobre él. Apagado: responde lo que esté bajo el dedo, así un pulgar que barre una fila de faders ajusta cada uno. Es el **TOMAR EL FOCO** del elemento ([ventana EDIT](edit-window.md)) |
| **V\|H** | acuesta un fader, o lo vuelve a poner de pie |
| **⧉** | duplica la selección |
| **+** | agrega a la selección los siguientes elementos que toques |
| **🗑** | elimina la selección |

## Configurar un elemento

Haz doble clic en él: [su ventana](edit-window.md) contiene su nombre, sus [colores](colour-picker.md),
[lo que envía](../osc/messages.md), su patch DMX y sus sensores. **ACTUALIZAR** conserva los cambios, **CANCELAR** lo
deja como estaba.

Con varios elementos seleccionados, su ventana los configura todos a la vez: el NOMBRE se vuelve un prefijo y cada
elemento conserva un número, en el orden en que los seleccionaste (un `#` en el NOMBRE es donde va el número: `CH_#_L`
da `CH_1_L`, `CH_2_L`...).

## Las pestañas integradas { #the-built-in-tabs }

**STAGE**, **SHOW CONTROL** y **GAMEPAD** también se pueden editar: los nombres de sus elementos y lo que envían. No se
pueden copiar a un layout propio; un layout propio empieza desde **+ NUEVO LAYOUT** en
[⚙️ **LAYOUTS**](../settings/layouts.md).

!!! note "En la edición básica"
    La edición básica conserva un solo layout propio, MI LAYOUT. **GUARDAR COMO…** y **+ NUEVO LAYOUT** necesitan easyOSC Pro.
