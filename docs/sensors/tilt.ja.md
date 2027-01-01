---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-tilt.png){ .add-icon } 傾き { #tilt }

![EDIT ウィンドウの設定](../images/en/sensors/tilt.webp){ .phone-shot }

*画面上を転がる球*

加速度の 2 軸を使い、水平なら中央、傾けると方向と角度に応じて点が転がります。絶対位置なのでずれませんが、その場でひねっても反応しません。

**2D センサー**です。「端末の動きに割り当て」で [X/Y PAD](../elements/xy-pad.md) または [POLAR PAD](../elements/polar-pad.md) を操作します。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「傾き」を選びます。

| 設定 | 機能 |
| --- | --- |
| **POINT 0** | **固定** では SET HERE で現在値を基準にし、手動で微調整できます。<br>**有効化時** では個別スイッチかタブの [SENSORS](../elements/sensors.md) で有効にするたびに基準を取り直します。<br>**なし** では測定値をそのまま使います。 |

⚙️ の加速度センサーの平滑化で調整します。0 は測定値のまま、100 はゆっくりと平均化して手ぶれを抑えます。

!!! note "無料版の制限"
    無料版でも自作のエレメントすべてに割り当てられます。
