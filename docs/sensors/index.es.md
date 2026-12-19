---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# Sensores

Los propios sensores del teléfono pueden mover un elemento: inclina el teléfono y un fader lo sigue, apúntalo y una rueda
gira. En la [ventana EDIT](../layouts/edit-window.md) de un elemento, **SENSORES**, toca **ASIGNAR A UN EJE DE SENSOR**
(un fader, una perilla, una rueda), **ASIGNAR AL MOVIMIENTO DEL TELÉFONO** (un pad, una [SPHERE](../elements/sphere.md)) o
**ASIGNAR A UN SENSOR** (un botón, un [TIMECODE](../elements/timecode.md)) y luego elige uno. Un sensor que el teléfono
no tiene aparece en gris, *no está en este teléfono*.

| Sensor | Lo que lee | Lo que hace |
| --- | --- | --- |
| ![](../images/en/sensors/icon-accelerometer-x.png){ .add-icon } [**ACELERÓMETRO X**](accelerometer-x.md) | roll, izquierda / derecha | Gira el teléfono hacia un costado. |
| ![](../images/en/sensors/icon-accelerometer-y.png){ .add-icon } [**ACELERÓMETRO Y**](accelerometer-y.md) | tilt, arriba hacia ti / hacia adelante | Inclina la parte de arriba del teléfono hacia adelante y regrésala. |
| ![](../images/en/sensors/icon-accelerometer-z.png){ .add-icon } [**ACELERÓMETRO Z**](accelerometer-z.md) | pantalla arriba / abajo | Pon el teléfono con la pantalla hacia arriba y luego voltéalo. |
| ![](../images/en/sensors/icon-gyroscope-x.png){ .add-icon } [**GIROSCOPIO X**](gyroscope-x.md) | velocidad de tilt | La VELOCIDAD del giroscopio, no un ángulo: se mueve mientras inclinas el teléfono (como quien asiente) y regresa al centro en cuanto te detienes. |
| ![](../images/en/sensors/icon-gyroscope-y.png){ .add-icon } [**GIROSCOPIO Y**](gyroscope-y.md) | velocidad de pan | La VELOCIDAD del giroscopio: se mueve mientras barres el teléfono (de izquierda a derecha) y luego regresa al centro. |
| ![](../images/en/sensors/icon-gyroscope-z.png){ .add-icon } [**GIROSCOPIO Z**](gyroscope-z.md) | velocidad de roll | La VELOCIDAD del giroscopio: se mueve mientras giras el teléfono (como un volante) y luego regresa al centro. |
| ![](../images/en/sensors/icon-heading.png){ .add-icon } [**RUMBO**](heading.md) | giro desde el punto 0 | El giroscopio: cuánto ha girado el teléfono desde el punto 0. |
| ![](../images/en/sensors/icon-compass.png){ .add-icon } [**BRÚJULA**](compass.md) | norte, 0-360° | El magnetómetro: hacia dónde apunta el teléfono, en sentido horario desde el norte magnético. |
| ![](../images/en/sensors/icon-magnetic-field.png){ .add-icon } [**CAMPO MAGNÉTICO**](magnetic-field.md) | un imán en la mano | La intensidad del campo que mide el magnetómetro: un imán pequeño en la mano, cuanto más cerca más alto, estable cuando la mano está quieta. |
| ![](../images/en/sensors/icon-light.png){ .add-icon } [**LUZ**](light.md) | lux | El sensor de luz frontal, en lux, entre MIN y MAX. |
| ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } [**DOPPLER ULTRASÓNICO**](ultrasound-doppler.md) | velocidad de la mano | La bocina emite un tono continuo que el oído no escucha, y el micrófono lo escucha rebotar en tu mano: más agudo cuando la mano se acerca, más grave cuando se aleja. |
| ![](../images/en/sensors/icon-sound.png){ .add-icon } [**SONIDO**](sound.md) | una banda de frecuencias, dB | El micrófono escucha la sala. |
| ![](../images/en/sensors/icon-feed.png){ .add-icon } [**FEED**](feed.md) | enlace a un feed | Un elemento [FEED](../elements/feed.md) de la pestaña lo controla, a través de su PRIMER VALOR: el primer número que lee ese valor, en el MIN - MAX propio de este elemento. |
| ![](../images/en/sensors/icon-lfo.png){ .add-icon } [**LFO**](lfo.md) | enlace a un LFO | Un elemento [LFO](../elements/lfo.md) de la pestaña lo controla: sus pulsos, en una curva propia, la del LFO copiada al enlazarlo. |
| ![](../images/en/sensors/icon-tilt.png){ .add-icon } [**INCLINACIÓN**](tilt.md) | una bola rodando en la pantalla | **2D**: para los elementos en dos dimensiones, el [X/Y PAD](../elements/xy-pad.md) y el [POLAR PAD](../elements/polar-pad.md).<br>El acelerómetro, los dos ejes: plano es el centro, y la inclinación fija hacia dónde y cuánto rueda el punto. |
| ![](../images/en/sensors/icon-aim.png){ .add-icon } [**APUNTAR**](aim.md) | pan y tilt | **2D**: para los elementos en dos dimensiones, el [X/Y PAD](../elements/xy-pad.md) y el [POLAR PAD](../elements/polar-pad.md).<br>El giroscopio, los dos ejes: pan a izquierda y derecha, tilt arriba y abajo. |
| ![](../images/en/sensors/icon-rotation.png){ .add-icon } [**ROTACIÓN**](rotation.md) | tilt · pan · roll | **3D**: para los elementos en tres dimensiones, la [SPHERE](../elements/sphere.md) y el [COLOUR](../elements/colour.md) (R, G, B).<br>El acelerómetro y el giroscopio juntos: los giros del teléfono, tilt sobre X (rojo), pan sobre Y (verde), roll sobre Z (azul); la bola gira con el teléfono. |
| ![](../images/en/sensors/icon-phone-clock.png){ .add-icon } [**RELOJ DEL TELÉFONO**](phone-clock.md) | hora del día | Solo para el [TIMECODE](../elements/timecode.md).<br>El reloj del teléfono: la hora del día, en la zona horaria del teléfono, a la CADENCIA del reloj, desplazada por OFFSET. |

Para iniciarlos y detenerlos en el escenario: un interruptor **SENSOR ON / OFF** en el elemento (**AGREGAR UN INTERRUPTOR
DE SENSOR A ESTE CONTROL**), o un solo interruptor para toda la pestaña, el elemento [SENSORES](../elements/sensors.md).

Paso a paso: [Asignar un sensor a un elemento (una brújula en la rueda)](../tutorials/wheel-on-compass.md).

!!! note "En la edición básica"
    En cualquier elemento propio: el ACELERÓMETRO (X, Y, Z e INCLINACIÓN), la BRÚJULA, APUNTAR y la ROTACIÓN. Las pestañas integradas tienen
    también su GIROSCOPIO. Los demás sensores, en un elemento propio, necesitan easyOSC Pro.
