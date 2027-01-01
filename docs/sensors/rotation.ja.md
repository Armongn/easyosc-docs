---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-rotation.png){ .add-icon } 回転 { #rotation }

![EDIT ウィンドウの設定](../images/en/sensors/rotation.webp){ .phone-shot }

*チルト、パン、ロール*

加速度センサーとジャイロを組み合わせ、X 軸のチルト（赤）、Y 軸のパン（緑）、Z 軸のロール（青）を測ります。球は端末と一緒に回り、止めた位置を保ちます。北を基準にしないため鉛直軸まわりに生じるずれは POINT 0 で補正します。

**3D センサー**です。「端末の動きに割り当て」で [SPHERE](../elements/sphere.md) または [色](../elements/colour.md) の R、G、B を操作できます。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「回転」を選びます。

| 設定 | 機能 |
| --- | --- |
| **POINT 0** | **固定** では SET HERE で現在値を基準にし、手動で微調整できます。<br>**有効化時** では個別スイッチかタブの [SENSORS](../elements/sensors.md) で有効にするたびに基準を取り直します。<br>**なし** では測定値をそのまま使います。 |
| **反転** | 指定軸の回転を表示、送信ともに反転 |

!!! note "無料版の制限"
    無料版でも自作のエレメントすべてに割り当てられます。
