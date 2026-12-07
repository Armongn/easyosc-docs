---
sources:
  - easyOSC/Controls/IrRemoteView.cs
  - easyOSC/Views/EditControlPopup.InfraRed.cs
  - easyOSC/Lang/elements/infrared.txt
checked: c8d15ec5
---

# ![](../images/en/add/infrared.png){ .add-icon } INFRARROJO

<div class="element-top" markdown>
![The INFRARED](../images/en/elements/infrared.webp){ .element-shot }
[![Its EDIT window: MISC SETTINGS](../images/en/elements/infrared-misc.webp){ .window-part }](../images/en/elements/infrared-misc.webp)
</div>

Un control remoto de televisor o de proyector, a través del propio emisor infrarrojo del teléfono: las pantallas y los
proyectores de un recinto, sin sus controles remotos. Su nombre predeterminado es **INFRARROJO**; el nombre es solo su
etiqueta. En BETA.

Solo en un teléfono con **emisor infrarrojo**: + AGREGAR solo lo ofrece ahí.

## Tocarlo

Sus teclas son las de un control remoto: encendido, entrada, el teclado numérico, las flechas y OK, volumen, canales,
fuentes, reproducción. VOL, CH y una flecha se repiten mientras se mantienen presionadas.

**PROBAR TODAS LAS MARCAS**, para un televisor del que no conoces la marca: una presión corta envía el código de cada
marca, una tras otra. Manteniéndolo presionado, prueba una marca por segundo y muestra su nombre: suelta cuando el
televisor reaccione.

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **CATEGORÍA** | lo que controla: TV, **PROYECTOR**, VCR, DVD, SAT, AMP, HIFI, DVD-T, AUX (todas las marcas) |
| **MARCA** | la marca del aparato, dentro de su categoría. Cada una dice si sus códigos se probaron: los de Hisense sí, en un 65A7HQTUK. Los proyectores (Barco, Panasonic, Epson, Sony, NEC, Optoma, BenQ...) vienen de bases de datos públicas y nunca se probaron; un control remoto por marca y protocolo (« Epson PROYECTOR »), el código que dan la mayoría de las tablas para cada tecla. |
| **TECLA MANTENIDA SE REPITE CADA** | milisegundos entre repeticiones mientras VOL, CH o una flecha se mantienen presionados. 110: la cadencia NEC, como el control remoto del propio televisor. 80 es el mínimo. |
| **BLOQUES** | las partes del control remoto que se muestran: Entrada / Encendido, Teclado numérico, Navegación, Volumen / Canales, Fuentes, Reproducción, Proyector (BLANK, FREEZE, PATTERN, AUTO, ASPECT, ZOOM, FOCUS). Un proyector muestra sus bloques Fuentes y Proyector, no el teclado numérico. |

La marca está escrita en la parte de arriba del control remoto. Una tecla para la que la marca no tiene código se dibuja
en gris en lugar de quitarse, así el control remoto conserva su forma. ZOOM y FOCUS se repiten mientras se mantienen
presionados.

Si no pasa nada: *Este teléfono no tiene emisor infrarrojo*, o *Este teléfono no permite el infrarrojo a otras apps*,
dice el elemento.
