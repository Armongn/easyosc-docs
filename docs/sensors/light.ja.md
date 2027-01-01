---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-light.png){ .add-icon } 照度 { #light }

![EDIT ウィンドウの設定](../images/en/sensors/light.webp){ .phone-shot }

*照度（lx）*

前面の照度センサーで MIN～MAX の照度を測ります。初期カーブは人の目の感覚に近い LOG です。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「照度」を選びます。

| 設定 | 機能 |
| --- | --- |
| **MIN**, **MAX** | 0 % と 100 % に対応する照度（lx） |
| **POINT 0** | 「固定」では SET HERE で今の明るさを MAX（100 %）にし、後から手入力できます。<br>「有効化時」では有効にした瞬間の測定値が MAX になります。 |
| カーブ | 初期値は LOG。タップで形を変更 |

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
