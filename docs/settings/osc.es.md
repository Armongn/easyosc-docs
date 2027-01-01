---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.IpRows.cs
  - easyOSC/Lang/windows/settings.txt
checked: 43046d5c
---

# ⚙️ OSC

![⚙️ OSC](../images/es/settings/osc.webp){ .phone-shot }

Adónde envía easyOSC su OSC, y dónde escucha lo que regresa. Lo que envía cada elemento está en
[Los mensajes OSC](../osc/messages.md).

## Enviar OSC

El **botón redondo** del mosaico OSC activa y desactiva el envío, sin abrir el mosaico. Encendido, easyOSC envía. Se queda
como lo dejas: encendido, easyOSC vuelve a enviar desde su siguiente inicio, como el DMX.

## La dirección de la computadora

**DIRECCIÓN IP** es la dirección de la computadora donde corre tu programa, por ejemplo `192.168.1.20`. El teléfono y la
computadora deben estar en la misma red: el mismo Wi-Fi, o un cable.

| Dirección | A qué llega |
| --- | --- |
| la propia dirección de una máquina (`192.168.1.20`) | solo a esa máquina. La mejor opción por Wi-Fi. |
| una dirección de [broadcast](../glossary.md#broadcast) (que termina en `.255`) | a todas las máquinas de la red, pero por Wi-Fi el OSC llega entonces tarde y a ráfagas: easyOSC te avisa |

**▾**, a la derecha del campo, abre las **direcciones IP recientes** a las que enviaste. **PUERTO DE ENVÍO**,
**PUERTO DE RECEPCIÓN** y **RUTA RAÍZ** también tienen su propio **▾**.

### Encontrar la computadora: el escaneo { #find-the-computer-the-scan }

¿No conoces la dirección de la computadora? La **lupa** junto a la [dirección IP](../glossary.md#ip-address) escanea la
red:

1. Toca la lupa: **ESCANEO DE RED** lista las máquinas que encuentra, con su nombre, su dirección y su fabricante,
   también una computadora cuyo firewall no responde nada (unos segundos). Mientras el círculo gira, sigue buscando y agrega lo que encuentra.
2. Toca una máquina.
3. **¿USAR ESTA DIRECCIÓN?**: toca **OK**. Su dirección llena DIRECCIÓN IP.

### Varias computadoras a la vez: MULTICAST

Marca **MULTICAST**, junto a DIRECCIÓN IP, para enviar el mismo OSC a varias máquinas: **+ AGREGAR UNA IP** agrega una
dirección, hasta cuatro. **✕** quita una.

### Un cable

Con un adaptador de USB a Ethernet, una línea bajo la dirección indica la dirección del teléfono en el cable
(`🔌 CABLE · teléfono ...`), y avisa cuando la dirección de la computadora no está en el rango del cable.

## Puerto y ruta raíz { #port-and-root-path }

| Ajuste | Qué es |
| --- | --- |
| **PUERTO DE ENVÍO** | el puerto en el que escucha tu programa |
| **RUTA RAÍZ** | el inicio de cada dirección, `/easyOSC` de forma predeterminada: consulta [la dirección](../osc/messages.md#the-address) |
| **PUERTO DE RECEPCIÓN** | el puerto en el que escucha el teléfono, para los elementos con **RECIBIR FEEDBACK OSC** marcado y los **[RECEIVER](../elements/receiver.md)** |

El teléfono escucha en su PUERTO DE RECEPCIÓN mientras ENVIAR OSC está activado y una pestaña tiene un RECEIVER, o un
elemento con RECIBIR FEEDBACK OSC marcado. Configura tu programa para que envíe su OSC a la dirección del teléfono en ese
puerto.

## Reenviar lo que llega { #relay }

Marca **REENVIAR LO QUE LLEGA**, al final de los ajustes OSC: cada mensaje OSC recibido sigue tal cual hacia las
direcciones de arriba, nunca hacia quien lo envió. Así un teléfono puede pasar lo que otro le envía. Activa primero el
**PUERTO DE RECEPCIÓN**: puede tener el mismo número que el PUERTO DE ENVÍO. Reenvía mientras ENVIAR OSC está activado; su
línea dice `de → a · mensajes reenviados: n`. Está en **BETA**. Paso a paso:
[Un teléfono reenvía el OSC de otro](../tutorials/relay.md).

## Verificarlo

**VERIFICAR LAS CONEXIONES**, arriba en ⚙️, dice en una línea si easyOSC envía y si hay una máquina en la dirección que
escribiste: verde cuando funciona, amarillo cuando podría estar mejor, rojo cuando falla.
