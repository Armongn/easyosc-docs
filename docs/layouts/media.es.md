---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Views/LogoPage.Tiles.cs
  - easyOSC/Lang/windows/pictures.txt
checked: cfbaaec6
---

# MULTIMEDIA

![A layout's MEDIA window](../images/es/editors/media.webp){ .phone-shot }

Las imágenes y los videos de un [layout](edit.md): su fondo, la imagen de su pestaña, las imágenes de sus elementos.
Ábrelo desde ⚙️ [LAYOUTS](../settings/layouts.md): el cuadro a la izquierda de la fila del layout, o su menú ⋯.

!!! tip "Tu propia imagen de fondo"
    Una imagen dibujada para tu layout, detrás de sus controles, paso a paso:
    [Tu propia imagen de fondo](../tutorials/background-image.md).

## Sus mosaicos { #its-tiles }

La ventana se abre en cuatro mosaicos, como ⚙️:

| Mosaico | Su botón redondo | Un toque en el mosaico |
| --- | --- | --- |
| **TU MULTIMEDIA** | - | tus imágenes y tus videos |
| **PESTAÑA** | la imagen en la pestaña del layout, **Activado** o **Desactivado** | sus ajustes |
| **PANTALLA** | la imagen en la pantalla del layout, **Activado** o **Desactivado** | sus ajustes |
| **CONTROLES** | tus propias imágenes en los elementos, **Activado** o **Desactivado** | sus ajustes |

La banda de una sección dice **‹ VOLVER** a su izquierda y **ON** (verde) u **OFF** (rojo) a su derecha: un toque en ella
cambia la sección como lo hace su botón redondo. Una sección desactivada muestra sus ajustes en gris. Un medio puesto en
un lugar activa ese lugar.

**PREVISUALIZAR**, la tarjeta encima de los mosaicos: un toque abre el layout tal como se verá, en grande, con sus
elementos reales. **MOSTRAR LOS CONTROLES** los muestra u oculta; **‹ VOLVER** regresa.

**↶** deshace el último cambio. **ACTUALIZAR** lo conserva todo, **CANCELAR** (o **✕**) deja todo como estaba.

## TU MULTIMEDIA { #your-media }

![YOUR MEDIA](../images/es/editors/media-your-media.webp){ .phone-shot }

Todas las imágenes y todos los videos que importaste, compartidos por todos los layouts. **+ IMPORTAR** trae uno desde el
teléfono: un video lo convierte primero el teléfono. **MINIATURAS** o **LISTA**.

- **⋯** en un medio abre su menú: **PONER EN LA PESTAÑA**, **PONER EN LA PANTALLA**, **RECORTAR IMAGEN…**,
  **PREVISUALIZAR**, **RENOMBRAR**, **ELIMINAR**, **GUARDAR EN…**.
- **Mantén presionado** un medio para arrastrarlo: a una carpeta, o a **PESTAÑA** / **PANTALLA** en la banda.
- **CARPETAS**: **+ CARPETA** crea una; **TODO** lo muestra todo; mantén presionada una carpeta para renombrarla o
  eliminarla (sus medios se quedan).
- Un medio eliminado desaparece al instante; **↶** lo devuelve con sus lugares. Solo se elimina definitivamente al
  **ACTUALIZAR**.

## PESTAÑA { #tab }

![TAB](../images/es/editors/media-on-the-tab.webp){ .phone-shot }

La imagen en la pestaña del layout, en el encabezado.

1. **LA IMAGEN**: su imagen y su nombre, **CAMBIAR IMAGEN**, **RECORTAR**, **QUITAR LA IMAGEN**. Sin imagen, la pestaña no
   muestra ninguna (nunca la de la pantalla) hasta que le pongas una.
2. **COLOCACIÓN**: **ANTES DEL TÍTULO** (la imagen antes del nombre de la pestaña) o **COMPLETO** (la imagen llena la
   pestaña). **TÍTULO**: el nombre de la pestaña sobre una imagen completa, con esta opacidad (0 % al principio).
3. **ENCUADRE**, con **COMPLETO**: PREDETERMINADO, AJUSTAR DENTRO, AJUSTAR FUERA o ESTIRAR PARA AJUSTAR.

## PANTALLA { #screen }

![SCREEN](../images/es/editors/media-on-the-screen.webp){ .phone-shot }

La imagen, o un video, en la pantalla del layout.

1. **LA IMAGEN**: su imagen y su nombre, **CAMBIAR IMAGEN**, **RECORTAR**, **QUITAR LA IMAGEN** (la biblioteca la
   conserva; la pantalla muestra entonces solo su COLOR DE FONDO, nunca la imagen de la pestaña).
2. **ENCUADRE**:

    | Ajuste | Hace |
    | --- | --- |
    | **PÍXEL PERFECTO** | la imagen en su propio tamaño |
    | **AJUSTAR DENTRO** | la imagen completa, dentro de la pantalla |
    | **AJUSTAR FUERA** | la pantalla cubierta, la imagen cortada en sus bordes |
    | **ESTIRAR PARA AJUSTAR** | la imagen cubre exactamente la pantalla bajo las pestañas: para una imagen dibujada sobre la captura del layout |

3. **PREVISUALIZAR**: el resultado. Arrastra el marco para colocar la imagen; sus esquinas cambian su tamaño.
   **IMAGEN HECHA PARA**: VERTICAL u HORIZONTAL.
4. **MEZCLA CON LOS CONTROLES**:

    | Ajuste | Hace |
    | --- | --- |
    | **COLOR DE FONDO** | el fondo del layout: el color de su pestaña hasta que elijas uno |
    | **POSICIÓN DE LA IMAGEN** | **FONDO**: detrás de los controles.<br>**PRIMER PLANO**: delante de ellos |
    | **OPACIDAD DEL FONDO**, **OPACIDAD DEL PRIMER PLANO** | cuánto se ve la imagen |
    | **FUSIÓN** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** u **OVERLAY** |
    | **OPACIDAD DE LOS CONTROLES** | con la imagen detrás: cuánto se ven los controles |

La imagen se hace para la pantalla estándar; la pantalla completa muestra la misma imagen, estirada a su forma.

## CONTROLES { #controls }

![CONTROLS](../images/es/editors/media-controls.webp){ .phone-shot }

Tus propias imágenes en las partes que se mueven de los elementos, en todos los elementos del layout. Una línea por parte, cada
una con su cuadro **CARGAR MULTIMEDIA**; una parte sin imagen la dibuja el tema.

| Elemento | Sus partes |
| --- | --- |
| [FADER](../elements/fader.md) | **BARRA** |
| [X/Y PAD](../elements/xy-pad.md) | **BARRAS**, **PUNTO** |
| [POLAR PAD](../elements/polar-pad.md) | **LÍNEA**, **PUNTO** |
| [PERILLA](../elements/knob.md), [RUEDA](../elements/wheel.md) | **MANIJA** |
| [CODIFICADOR](../elements/encoder.md) | **ANILLO EXTERIOR**, **ANILLO INTERIOR** (**MISMA IMAGEN PARA LOS DOS**) |
| [TRIGGER](../elements/trigger.md) | **PRESIONAR**, **SOLTAR** |
| [TOGGLE](../elements/toggle.md) | **ON**, **OFF** |

Debajo de las líneas, para todas las imágenes:

| Ajuste | Hace |
| --- | --- |
| **MÁS ALLÁ DE LOS BORDES** | las imágenes pueden salirse de los bordes de su elemento.<br>Sin marcar: se quedan dentro |
| **SOMBRA PROYECTADA** | una sombra bajo cada imagen: su color, su opacidad, su ángulo (0 arriba, 90 a la derecha), su distancia y su tamaño |

## EXPORTAR LA CAPTURA DEL LAYOUT DE LA PESTAÑA… { #export }

Debajo de los mosaicos: una imagen del layout, para dibujar encima tu propio fondo. Luego importa tu diseño con
**ESTIRAR PARA AJUSTAR**.

| Opción | Hace |
| --- | --- |
| **FONDO** | **SIN FONDO**: solo los controles.<br>**CON FONDO**: sobre la imagen del layout |
| **ORIENTACIÓN** | **VERTICAL**, **HORIZONTAL** o **AMBOS**, según IMAGEN HECHA PARA; el teléfono gira un momento para la otra |
| **BARRA DE PESTAÑAS** | **SIN PESTAÑAS** o **CON PESTAÑAS** |
