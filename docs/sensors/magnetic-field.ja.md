---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-magnetic-field.png){ .add-icon } 磁場 { #magnetic-field }

![EDIT ウィンドウの設定](../images/en/sensors/magnetic-field.webp){ .phone-shot }

*手に持った磁石*

磁石を近づけるほど磁場の強さが増し、手を止めると安定します。地磁気（25～65 µT）が下限の目安で、近くの金属にも影響されます。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「磁場」を選びます。

| 設定 | 機能 |
| --- | --- |
| **分** | 0 % に対応。磁石を離したときの表示値より少し高めに設定 |
| **MAX** | 100 %: 磁石を一番近づけたときの値。小さな磁石でも数 cm の距離で数百 µT になり、センサーは 2000 を超えたあたりで頭打ちになります。 |

端末を固定し、磁石の同じ面を向けたまま近づけたり離したりします。MIN は離したときの値より少し上、MAX は使いたい最短距離での値にします。

ベータ版の機能です。

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
