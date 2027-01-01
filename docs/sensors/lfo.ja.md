---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-lfo.png){ .add-icon } LFO { #lfo }

![EDIT ウィンドウの設定](../images/en/sensors/lfo.webp){ .phone-shot }

*LFO との連動*

同じタブの [LFO](../elements/lfo.md) の拍に合わせて動きます。連動時にコピーしたカーブを使います。LFO を停止するとその位置を保ちます。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「LFO」を選びます。

| 設定 | 機能 |
| --- | --- |
| **連動先** | 連動するタブ内の LFO |
| **LIKE SOURCE LFO** | オンなら元の LFO のカーブ変更が全連動先にも反映されます。ここでカーブに触れると個別設定になります。 |
| **OFFSET** | 元の拍に対する遅れ。25 % ごとに 1/4 周期遅れます。4 個を等間隔にずらすとチェイスになります。 |

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
