---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-compass.png){ .add-icon } コンパス { #compass }

![EDIT ウィンドウの設定](../images/en/sensors/compass.webp){ .phone-shot }

*磁北から 0～360°*

磁気センサーで端末の向きを磁北から時計回りに測ります。磁北と真北の差は地域により数度から 20° 以上です。スピーカーや鉄骨トラスの近くでは誤差が生じます。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「コンパス」を選びます。

| 設定 | 機能 |
| --- | --- |
| **POINT 0** | **固定** では SET HERE で現在値を基準にし、手動で微調整できます。<br>**有効化時** では個別スイッチかタブの [SENSORS](../elements/sensors.md) で有効にするたびに基準を取り直します。<br>**なし** では測定値をそのまま使います。 |
| **北を指し続ける** | オンなら端末を回しても針が北を指し、送信値も針に追従します。オフなら POINT 0 からの端末の向きを表示します。 |
| **OFFSET** | 北を指す設定で、北から時計回りに -180～+180° 補正します。90 なら針は東を指します。 |

手順は「[ホイールにコンパスを割り当てる](../tutorials/wheel-on-compass.md)」をご覧ください。

!!! note "無料版の制限"
    無料版でも自作のエレメントすべてに割り当てられます。
