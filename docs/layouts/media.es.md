---
sources:
  - easyOSC/Views/LogoPage.cs
  - easyOSC/Views/LogoPage.Tiles.cs
  - easyOSC/Lang/windows/pictures.txt
checked: 87affaa8
---

# MULTIMEDIA

![A layout's MEDIA window](../images/es/editors/media.webp){ .phone-shot }

Las imágenes y los videos de un [layout](edit.md): su fondo, la imagen de su pestaña, las imágenes de sus elementos.
Ábrelo desde los [PARÁMETROS](../settings/layouts.md#parameters) del layout: uno de sus cuatro cuadros.

!!! tip "Tu propia imagen de fondo"
    Una imagen dibujada para tu layout, detrás de sus controles, paso a paso:
    [Tu propia imagen de fondo](../tutorials/background-image.md).

## Sus cuatro cuadros { #its-tiles }

En los PARÁMETROS del layout, bajo **ESTILO**, cuatro cuadros, cada uno con la imagen en uso bajo su título:

| Cuadro | Su botón redondo, y ON / OFF debajo | Un toque en el cuadro |
| --- | --- | --- |
| **TU MULTIMEDIA** | - | tus imágenes y videos |
| **PESTAÑA** | la imagen en la pestaña del layout | sus ajustes |
| **PANTALLA** | la imagen en la pantalla del layout | sus ajustes |
| **CONTROLES** | tus propias imágenes en los elementos | sus ajustes |

La banda de una sección muestra **‹ VOLVER** a la izquierda (vuelve a los PARÁMETROS, como los dejaste) y **ON** (verde) u
**OFF** (rojo) a la derecha: un toque la enciende o la apaga, como su botón redondo. Una sección apagada muestra sus
ajustes en gris. Un medio puesto en un lugar lo enciende.

Al pie de una sección: **CANCELAR** olvida, **↶** deshace el último cambio, **ACTUALIZAR** lo guarda. El ACTUALIZAR de los
PARÁMETROS lo escribe todo, su CANCELAR lo olvida todo.

## TU MULTIMEDIA { #your-media }

![YOUR MEDIA](../images/es/editors/media-your-media.webp){ .phone-shot }

Todas las imágenes y todos los videos que importaste, compartidos por todos los layouts. **+ IMPORTAR** trae uno desde el
teléfono: un video lo convierte primero el teléfono. **MINIATURAS** o **LISTA**.

Un video se repite en loop: arrastra **INICIO** y **FIN** para quedarte con 1 a 30 s, el **CROSSFADE** oculta el
corte, y luego **CONVERTIR E IMPORTAR** (una barra muestra cuánto falta). Esta ventana está en **BETA**.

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

1. **LA IMAGEN**: su imagen y su nombre, **CAMBIAR**, **RECORTAR**, **QUITAR**. Sin imagen, la pestaña no
   muestra ninguna (nunca la de la pantalla) hasta que le pongas una.
2. **COLOCACIÓN**: **ANTES DEL TÍTULO** (la imagen antes del nombre de la pestaña) o **COMPLETO** (la imagen llena la
   pestaña). **TÍTULO**: el nombre de la pestaña sobre una imagen completa, con esta opacidad (0 % al principio).
3. **ENCUADRE**, con **COMPLETO**: PREDETERMINADO, AJUSTAR DENTRO, AJUSTAR FUERA o ESTIRAR PARA AJUSTAR.

## PANTALLA { #screen }

![PANTALLA](../images/es/editors/media-on-the-screen.webp){ .phone-shot }

La imagen, o un video, en la pantalla del layout.

1. **LA IMAGEN**: una para **ESTÁNDAR** (bajo las pestañas) y una para **PANTALLA COMPLETA** (sin pestañas: una
   [PRESENTACIÓN](../settings/lock.md#presentation), o [ENLARGE](../elements/enlarge.md)). Al lado de cada una: **CAMBIAR**,
   **RECORTAR**, **QUITAR** (la biblioteca la conserva; la pantalla muestra entonces solo su COLOR DE FONDO) y **EXPORTAR
   CAPTURA** ([más abajo](#export)). Un toque en una imagen muestra la vista previa en su modo; dos toques la muestran sola,
   a pantalla completa: dos dedos hacen zoom. Con el teléfono en horizontal, las dos lado a lado.
2. **ENCUADRE**:

    | Ajuste | Hace |
    | --- | --- |
    | **PÍXEL PERFECTO** | la imagen en su propio tamaño |
    | **AJUSTAR DENTRO** | la imagen completa, dentro de la pantalla |
    | **AJUSTAR FUERA** | la pantalla cubierta, la imagen cortada en sus bordes |
    | **ESTIRAR PARA AJUSTAR** | la imagen cubre exactamente la pantalla, derecha: para una imagen dibujada sobre la captura del layout |

3. **PREVISUALIZAR**, con **ESTÁNDAR** y **PANTALLA COMPLETA** en su línea: el resultado. Arrastra el marco para colocar la
   imagen; sus esquinas cambian su tamaño, sus lados la estiran. El **asa redonda** arriba a la derecha la gira: se detiene en
   0, 90, 180 y 270°, con el ángulo a la vista mientras gira. Más allá del borde de la pantalla, las asas siguen a tu alcance.
   **IMAGEN HECHA PARA**: VERTICAL u HORIZONTAL. **VISTA PREVIA COMPLETA**, junto a **MOSTRAR LOS CONTROLES**: el layout tal como
   se verá, en grande, con sus elementos reales.
4. **MEZCLA CON LOS CONTROLES**:

    | Ajuste | Hace |
    | --- | --- |
    | **COLOR DE FONDO** | el fondo del layout: el color de su pestaña hasta que elijas uno |
    | **POSICIÓN DE LA IMAGEN** | **FONDO**: detrás de los controles.<br>**PRIMER PLANO**: delante de ellos |
    | **OPACIDAD DEL FONDO**, **OPACIDAD DEL PRIMER PLANO** | cuánto se ve la imagen |
    | **FUSIÓN** | **NORMAL**, **ADDITIVE (LINEAR DODGE)**, **MULTIPLY** u **OVERLAY** |
    | **OPACIDAD DE LOS CONTROLES** | con la imagen detrás: cuánto se ven los controles |

Una pantalla con una sola imagen la muestra también en el otro modo, estirada a su forma.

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

## EXPORTAR CAPTURA { #export }

Al lado de cada imagen de la pantalla: una imagen del layout al tamaño de esa pantalla, nunca con las pestañas, para dibujar
encima tu propio fondo. Luego importa tu diseño con **ESTIRAR PARA AJUSTAR**.

| Opción | Hace |
| --- | --- |
| **FONDO** | **SIN FONDO**: solo los controles.<br>**CON FONDO**: sobre la imagen del layout |
| **ORIENTACIÓN** | **VERTICAL**, **HORIZONTAL** o **AMBOS**, según IMAGEN HECHA PARA; el teléfono gira un momento para la otra |