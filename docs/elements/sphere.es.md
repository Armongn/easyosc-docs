---
sources:
  - easyOSC/Controls/SphereView.cs
  - easyOSC/Lang/elements/sphere.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
---

# ![](../images/es/add/sphere.png){ .add-icon } SPHERE

<div class="element-top" markdown>
![The SPHERE](../images/es/elements/sphere.webp){ .element-shot }
[![Its EDIT window: OSC](../images/es/elements/sphere-osc.webp){ .window-part }](../images/es/elements/sphere-osc.webp)
[![Its EDIT window: MISC SETTINGS](../images/es/elements/sphere-misc.webp){ .window-part }](../images/es/elements/sphere-misc.webp)
</div>

Una bola que giras en 3D: la orientación de un objeto en un programa 3D, una luz robótica, una cámara.

## Tocarla

| Gesto | Hace |
| --- | --- |
| un dedo | hace rodar la bola, como una bola rueda bajo tu mano |
| dos dedos | la giran sobre el propio eje de la pantalla |
| un lanzamiento | con **ROTACIÓN LIBRE**, sigue girando y se frena hasta detenerse |
| un doble toque | la regresa con suavidad a su PREDETERMINADO, con **DOBLE TOQUE PARA RESTABLECER LA POSICIÓN** |

## Lo que envía

Dos maneras, que se eligen en su ventana:

| Modo | Envía |
| --- | --- |
| **3D** | los tres giros sobre X, Y y Z, en su **ORDEN DE ROTACIÓN**: -180° a 180° enviados como 0 a 1 de forma predeterminada |
| **4D** | el cuaternión W, X, Y, Z: la rotación completa, sin gimbal lock. Lo que leen los programas 3D. Sin procesar, de -1 a 1, de forma predeterminada. |

Todos los valores van en un solo mensaje de forma predeterminada; sus formas están en
[Los mensajes OSC](../osc/messages.md#the-values-form).

## Sus ajustes en EDIT

| Ajuste | Lo que hace |
| --- | --- |
| **PREDETERMINADO** | donde empieza, y adonde la regresan [RESET](reset.md) y un doble toque: haz rodar la esfera, o escribe sus giros |
| **BLOQUEAR UN EJE** | un eje bloqueado no gira bajo el dedo. Un sensor sí lo sigue girando. |
| **ROTACIÓN LIBRE** | la bola gira bajo el dedo como un trackball y sigue girando al lanzarla. Los anillos siguen dibujados, como guías. |
| **DOBLE TOQUE PARA RESTABLECER LA POSICIÓN** | un doble toque la regresa con suavidad a su PREDETERMINADO |
| **RESET · SIN GIRO** | su PREDETERMINADO de vuelta a ningún giro |

## DMX y sensores

| | |
| --- | --- |
| **DMX** | 3D: tres canales, un giro cada uno, en el **ORDEN** elegido. 4D: cuatro canales, las partes del cuaternión leídas de 0 a 255, W X Y Z o X Y Z W según lo que espere el programa receptor. Consulta [⚙️ DMX](../settings/dmx.md). |
| **SENSORES** | [**ROTACIÓN**](../sensors/rotation.md) la gira con el teléfono: entonces los dedos ya no la mueven. Su banda con el nombre es su interruptor SENSOR ON / OFF. |
