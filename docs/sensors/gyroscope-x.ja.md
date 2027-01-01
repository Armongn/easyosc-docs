---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-gyroscope-x.png){ .add-icon } ジャイロスコープ X { #gyroscope-x }

![EDIT ウィンドウの設定](../images/en/sensors/gyroscope-x.webp){ .phone-shot }

*チルトの速度*

端末をうなずくように前後に傾ける速さに反応します。動きを止めるとすぐ中央に戻ります。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「ジャイロスコープ X」を選びます。

| 設定 | 機能 |
| --- | --- |
| **POINT 0** | **固定** では SET HERE で現在値を基準にし、手動で微調整できます。<br>**有効化時** では個別スイッチかタブの [SENSORS](../elements/sensors.md) で有効にするたびに基準を取り直します。<br>**なし** では測定値をそのまま使います。 |

⚙️ のジャイロスコープの平滑化で調整します。0 は測定値のまま、100 はゆっくりと平均化して手ぶれを抑えます。

!!! note "無料版の制限"
    無料版では内蔵タブで使えます。自作エレメントへの割り当てには easyOSC Pro が必要です。
