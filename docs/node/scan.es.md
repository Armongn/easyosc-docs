---
sources:
  - easyOSCNode/ScanPage.cs
  - easyOSC/Services/NetworkScan.cs
  - easyOSC/Lang/windows/node.txt
checked: 6424e671
---

# ESCANEO DE RED

![ESCANEO DE RED](../images/es/node/scan.webp){ .pc-shot }

Lista las máquinas de las redes de esta computadora: su nombre, su dirección IP, su MAC y su fabricante, y lo que
responde a [Art-Net](../glossary.md#art-net). **ESCANEAR** vuelve a preguntar; el deslizador de la derecha fija qué tan
amplio: **/24** (la propia red de esta computadora, unos segundos), **/22**, **/16**, **/8**. Más amplio que /24, una
barra muestra el avance, con **CANCELAR**.

<div class="clear"></div>

| Ajuste | Lo que hace |
| --- | --- |
| **+ NODES REMOTOS** | también le pregunta a cada node enlazado con este lo que encuentra en sus propias redes; **VISTO POR** dice quién encontró cada máquina |
| **MOSTRAR IPv6** | la dirección IPv6 de cada máquina bajo su IPv4 |

| Columna | Dice |
| --- | --- |
| **NOMBRE** | el nombre que se da la máquina, o el tuyo |
| **IP** | su dirección: la que hay que escribir en el teléfono |
| **ENRUTAMIENTO MIDI** | ✓: su dirección está en ENRUTAMIENTO MIDI |
| **NODE** | ✓: easyOSCNode corre en ella |
| **VISTO POR** | el node que la encontró |
| **MAC**, **FABRICANTE** | su tarjeta de red, y quién la fabricó |
| **ART-NET** | lo que responde a Art-Net ahí (un node DMX, una consola de iluminación, un media server...): los [universos](../glossary.md#universe) que recibe y envía, y luego su nombre. Un teléfono conectado a este node: los universos que envía a través de él. ¿Cortado? Deja el puntero sobre la fila para leerlo entero. |

Haz clic en el encabezado de una columna para ordenar por ella, otra vez para el orden inverso. Clic derecho en una
máquina: **Agregar al ENRUTAMIENTO MIDI**, **Cambiar nombre…** (un nombre propio, guardado por su MAC), **EMPAREJAR ESTE
NODE** (un node encontrado pero no vinculado con este). Una computadora que corre easyOSCNode se reconoce desde el primer
escaneo.
