---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Services/TcpControl.cs
checked: a95411be
toc_left: true
category_icon: material/view-dashboard-outline
hide:
  - toc
---

# Layouts

Páginas de controles listas para tocar, para abrir en easyOSC. easyOSC mismo está en [Programas](software.md).

## Importar un layout

Layouts listos para tocar: descarga uno, impórtalo, ponlo en una pestaña.

1. Descarga su `.zip` de abajo, en el teléfono o en la computadora donde corre easyOSC.
2. En easyOSC: **⚙️** > **LAYOUTS** > **IMPORTAR ARCHIVO DE LAYOUT…**, y luego elige el `.zip`. Sus imágenes vienen
   con él.
3. Mantén presionada una pestaña y elige el layout (consulta [Elegir y ordenar las pestañas](../tips/organise-tabs.md)).

!!! note "En la edición básica"
    IMPORTAR ARCHIVO DE LAYOUT… necesita easyOSC Pro.

## MADRIX DECK

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MADRIX DECK](files/madrix-deck.jpeg)
</div>
<div class="patch-words" markdown>
Toca un deck de MADRIX: dos decks de 16 efectos con su pitch, el crossfader, el master, STROBE, FREEZE y RESET.
Hecho por [Antoine Planchais](https://www.instagram.com/planchais.antoine/){ target=_blank }, ¡muchas gracias a él!

[Descargar Madrix_Deck.zip](files/Madrix_Deck.zip){ .md-button }
</div>
</div>

---

## OBS REMOTE

<div class="patch" markdown>
<div class="patch-shot" markdown>
![OBS REMOTE](files/obs-remote.jpeg)
</div>
<div class="patch-words" markdown>
OBS Studio (28 o posterior) desde el teléfono, sin plugin: grabación, pausa, stream, cámara virtual, dos mutes, tres
escenas, replay y transición. Los botones se encienden según el estado del propio OBS.

1. En OBS: **Tools** > **WebSocket Server Settings**, marca **Enable WebSocket server** y luego **Show Connect Info**.
2. En easyOSC, escribe la dirección en el elemento **IP**, abajo: todos los botones la siguen. La contraseña va en la
   [ventana EDIT](../layouts/edit-window.md) de los botones, [todos a la vez](../tips/multiple-selection.md).
3. ¿Tus escenas tienen otros nombres? Elígelas en la ventana EDIT de cada botón SCENE (consulta [TCP](../elements/tcp.md)).

[Descargar OBS_REMOTE.zip](files/OBS_REMOTE.zip){ .md-button }
</div>
</div>

---

## MEDIA PLAYER

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MEDIA PLAYER](files/media-player.jpeg)
</div>
<div class="patch-words" markdown>
Un control remoto para lo que se reproduce en una computadora, por Bluetooth: play / pausa, atrás, adelante, volumen,
arriba y abajo, pantalla completa, y un trackpad para el mouse. Primero conecta el teléfono a la computadora (consulta
[⚙️ BLUETOOTH](../settings/bluetooth.md)).

[Descargar MEDIA_PLAYER.zip](files/MEDIA_PLAYER.zip){ .md-button }
</div>
</div>

---

## BAND FILTER

<div class="patch" markdown>
<div class="patch-shot" markdown>
![BAND FILTER](files/band-filter.jpeg)
</div>
<div class="patch-words" markdown>
Un ecualizador de ocho bandas sobre un skin de madera: siete bandas de 63 Hz a 5 kHz y un nivel, dos encoders y un RESET.
Sus faders tienen TOMAR EL FOCO desactivado: un solo pulgar dibuja toda la curva (consulta
[Barrer una fila](../tips/sweep-a-row.md)). Su aspecto muestra lo que tus propias imágenes le hacen a un layout.

[Descargar BAND_FILTER.zip](files/BAND_FILTER.zip){ .md-button }
</div>
</div>
