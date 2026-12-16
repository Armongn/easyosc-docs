---
sources:
  - easyOSC/Views/SettingsPage.Layouts.cs
  - easyOSC/Lang/windows/settings.txt
checked: 87affaa8
---

# LAYOUTS

![⚙️ LAYOUTS](../images/es/settings/layouts.webp){ .phone-shot }

Un **layout** es una página de elementos; cada **pestaña** del encabezado muestra uno. Este mosaico contiene las pestañas
y todos los layouts. Consulta también [Los layouts y EDIT](../layouts/edit.md) y el
[organizador de layouts](../layouts/layout-organiser.md), manteniendo presionada una pestaña.

| Ajuste | Lo que hace |
| --- | --- |
| **PESTAÑAS** | cuántas pestañas tiene el encabezado. Con más de seis, se desplazan. |
| **ORGANIZAR LAS PESTAÑAS…** | abre el [organizador de layouts](../layouts/layout-organiser.md) |
| **LISTA DE LAYOUTS** | todos los layouts, en mosaicos o en lista, como en el [organizador de layouts](../layouts/layout-organiser.md): su línea de búsqueda, el ícono de lista o mosaicos, el orden. El **⋯** redondo de un layout - o **mantenerlo presionado**, con un anillo que se llena a su alrededor - abre sus **PARÁMETROS** (en uno integrado: su menú). |
| **+ NUEVO LAYOUT** | un layout propio vacío |
| **IMPORTAR ARCHIVO DE LAYOUT…** | un layout de easyOSC, `.json` o `.zip`. Un nombre que ya está en uso: **REEMPLAZAR POR EL NUEVO** o **CONSERVAR AMBOS**. |
| **RESTABLECER LOS LAYOUTS ORIGINALES** | vuelve a poner STAGE, SHOW CONTROL y GAMEPAD en TAB 01, 02 y 03, con sus nombres, rangos y colores de fábrica. Tus propios layouts se conservan, solo se quitan de las pestañas. |

## Los PARÁMETROS de un layout { #parameters }

Su **NOMBRE**, el color de la pestaña en un recuadro a su final (una rueda de colores mientras no se elija ninguno); bajo
**ESTILO**, los cuatro cuadros de [MULTIMEDIA](../layouts/media.md) (**TU MULTIMEDIA**, **PESTAÑA**, **PANTALLA**, **CONTROLES**),
cada uno con su ON / OFF y la imagen en uso: un toque abre MULTIMEDIA en esa parte; su **ORIENTACIÓN** (LIBRE, HORIZONTAL o
VERTICAL mientras está en pantalla); su **CUADRÍCULA** en una línea (X a lo ancho, Y a lo alto: los elementos se quedan donde
están, ajustados a las nuevas celdas); luego **DUPLICAR**, **EXPORTAR…** y **ELIMINAR** en una línea, y **ASIGNAR A UNA
PESTAÑA…**. **CANCELAR**, **↶** (un cambio de la ventana, MULTIMEDIA incluido) y **ACTUALIZAR**; **✕** cierra como CANCELAR.

Las contraseñas (las de un botón [TCP](../elements/tcp.md)) no van en un archivo exportado: se vuelven a escribir después
de importar.

!!! note "En la edición básica"
    Un solo layout propio, MI LAYOUT. + NUEVO LAYOUT, IMPORTAR ARCHIVO DE LAYOUT… y la exportación necesitan easyOSC Pro.
