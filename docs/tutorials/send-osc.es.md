---
sources:
  - easyOSC/Views/SettingsPage.xaml
  - easyOSC/Views/SettingsPage.xaml.cs
  - easyOSC/Lang/windows/settings.txt
checked: a55ed9b2
---

# ![](../images/es/icons/osc.png){ .add-icon } Enviar OSC a otra máquina

!!! abstract "Tutorial"
    Paso a paso, de principio a fin. Cada ajuste que usa se explica en la [documentación](../index.md).

El teléfono envía, tu programa escucha en otra máquina: aquí está todo lo que hay que ajustar y verificar para que el OSC
llegue.

## 1. La misma red

1. Pon el teléfono y la computadora en la misma red: el mismo Wi-Fi, o la computadora con un cable al mismo router.
2. Compara sus direcciones: la del teléfono está en el mosaico ⚙️ **ACERCA DE**, la de la computadora se encuentra más
   abajo. En la mayoría de las redes sus tres primeros números son iguales: `192.168.1.34` y `192.168.1.20`.
3. Evita un Wi-Fi de invitados: a menudo impide que sus dispositivos se vean entre sí. Una VPN en el teléfono o en la
   computadora lleva los mensajes a otra parte: desactívala para la prueba.

## 2. En la computadora

1. En tu programa, activa su entrada OSC y anota su [**puerto**](../glossary.md#port) (por ejemplo `8000`).
2. Anota la [dirección IP](../glossary.md#ip-address) de la computadora:
    - **Windows**: Configuración › Red e Internet › Wi-Fi (o Ethernet) › las propiedades de la red: **Dirección IPv4**.
      O escribe `ipconfig` en un símbolo del sistema.
    - **macOS**: Ajustes del Sistema › Wi-Fi › Detalles › TCP/IP: **Dirección IP**. O escribe `ipconfig getifaddr en0`
      en la Terminal.
    - **Con easyOSCNode** en la computadora: su ventana muestra la **dirección IPv4** de cada adaptador de red debajo de
      sus botones, y el [ESCANEO DE RED](../node/scan.md) lista las demás máquinas de la red con las suyas.
3. Verifica que ningún otro programa ocupe el puerto: solo un programa a la vez puede escuchar en él. Con tu programa
   cerrado, escribe:
    - **Windows**, en un símbolo del sistema: `netstat -ano -p udp | findstr :8000`
    - **macOS**, en la Terminal: `lsof -nP -iUDP:8000`

    Una línea significa que otro programa escucha ahí: ciérralo, o elige otro puerto, en tu programa y en easyOSC.
4. Deja pasar el OSC por el firewall:
    - **Windows**: la primera vez que tu programa escucha, Windows pregunta: permítelo en las **redes privadas**. El
      Wi-Fi debe ser privado: Configuración › Red e Internet › Wi-Fi › la red › **Tipo de perfil de red: Privado**. En
      una red pública, Windows bloquea lo que entra.
    - **macOS**: Ajustes del Sistema › Red › Firewall: si está activado, en **Opciones**, configura tu programa en
      **Permitir conexiones entrantes**.

## 3. En easyOSC

1. Abre ⚙️ y el mosaico **OSC**.

    ![](../images/es/tutorials/send-osc-1.webp){ .phone-shot .below }
2. **DIRECCIÓN IP**: escribe la dirección de la computadora, o deja que la lupa
   [la encuentre](../settings/osc.md#find-the-computer-the-scan).
3. **PUERTO DE ENVÍO**: escribe el puerto de tu programa.
4. Activa **ENVIAR OSC**.

Escribe la dirección de la propia computadora: una de [broadcast](../glossary.md#broadcast) (que termina en `.255`) llega
tarde y a ráfagas por Wi-Fi.

## 4. Verificar que sale

1. Mueve un elemento en **MI LAYOUT** y luego abre el mosaico **OSC**

    ![](../images/es/tutorials/send-osc-2.webp){ .phone-shot .below }
   otra vez: su recuadro muestra los últimos mensajes puestos en la red, el más reciente arriba. Nada ahí: ENVIAR OSC está
   desactivado.
2. Toca **VERIFICAR LAS CONEXIONES**, arriba en ⚙️. Su línea

    ![](../images/es/tutorials/send-osc-3.webp){ .phone-shot .below }
   OSC dice si una máquina responde en esa dirección:

| La línea OSC dice | Qué hacer |
| --- | --- |
| *... está en la red* | la máquina está ahí: si tu programa no ve nada, revisa su puerto y su entrada OSC |
| *nadie en ... en esta red* | una dirección equivocada, o la computadora está apagada o suspendida |
| *... está detrás de un router* | el teléfono y la computadora no están en la misma red: regresa al paso 1 |
| *no envía (ENVIAR OSC)* | activa ENVIAR OSC |

## 5. Verificar que llega

1. Cierra tu programa e inicia un monitor OSC en la computadora (un pequeño programa que muestra cada mensaje OSC que
   llega a un puerto), en el mismo puerto.
2. Mueve un elemento. Aparecen sus mensajes: la red está bien, revisa los ajustes de tu programa. Nada: regresa al
   firewall y a la red.
3. Tu programa recibe pero nada se mueve: compara las direcciones. easyOSC envía `/easyOSC/FADER`, la
   [RUTA RAÍZ](../osc/messages.md#the-address) y luego el nombre del elemento, con las mayúsculas tal como se escribieron:
   muchos programas distinguen `/fader` de `/FADER`.

## Sigue sin pasar nada

- Prueba el hotspot del teléfono: la computadora se une al propio Wi-Fi del teléfono, sin nada en medio.
- O un cable USB, a través de [easyOSCNode](connect-node.md).

## Tutorial en video { #video-tutorial }

Todo el tutorial en dos minutos, en el teléfono: cada paso escrito abajo, un círculo ámbar donde toca el dedo.

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../../videos/en/send-osc.mp4"></video>
