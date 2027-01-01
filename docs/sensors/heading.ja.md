---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-heading.png){ .add-icon } 方位 (相対) { #heading }

![EDIT ウィンドウの設定](../images/en/sensors/heading.webp){ .phone-shot }

*基準からの回転角*

ジャイロで POINT 0 からの回転角を測ります。北を基準とせず、金属の近くでも使えます。少しずつ生じるずれは POINT 0 でリセットします。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「方位 (相対)」を選びます。

| 設定 | 機能 |
| --- | --- |
| **POINT 0** | **固定** では SET HERE で現在値を基準にし、手動で微調整できます。<br>**有効化時** では個別スイッチかタブの [SENSORS](../elements/sensors.md) で有効にするたびに基準を取り直します。<br>**なし** では測定値をそのまま使います。 |

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
