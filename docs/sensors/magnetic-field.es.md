---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
---

# ![](../images/es/sensors/icon-magnetic-field.png){ .add-icon } CAMPO MAGNÉTICO

![Its settings in the EDIT window](../images/es/sensors/magnetic-field.webp){ .phone-shot }

*un imán en la mano*

La intensidad del campo que mide el magnetómetro: un imán pequeño en la mano, cuanto más cerca más alto, estable cuando
la mano está quieta. El campo propio de la Tierra (25 a 65 µT) es el mínimo, y el metal cercano lo mueve.

**Mueve** un [FADER](../elements/fader.md), una [PERILLA](../elements/knob.md) o una [RUEDA](../elements/wheel.md), y un
eje de un pad, de un COLOUR o de una [SPHERE](../elements/sphere.md) en **EJE · SEPARADOS**.

## Sus ajustes

En la [ventana EDIT](../layouts/edit-window.md) del elemento, **SENSORES**, una vez elegido CAMPO MAGNÉTICO:

| Ajuste | Lo que hace |
| --- | --- |
| **MIN** | el 0 % del elemento: justo por encima de lo que muestra la lectura con el imán lejos |
| **MAX** | el 100 %: lo que lee con el imán lo más cerca. Un imán pequeño a unos cm da cientos de µT; el sensor se detiene en algún punto más allá de 2000. |

**Qué probar**: un imán en la mano, el teléfono quieto, cerca y lejos: la lectura sube y baja. MIN justo por encima de la
lectura con el imán lejos, MAX en lo más cerca que quieras. Mantén el mismo lado del imán hacia el teléfono.

En BETA.

!!! note "En la edición básica"
    Los sensores de la edición básica solo mueven las pestañas integradas. Un sensor en cualquier elemento propio es de easyOSC Pro.
