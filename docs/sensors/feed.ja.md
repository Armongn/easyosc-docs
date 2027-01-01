---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-feed.png){ .add-icon } FEED { #feed }

![EDIT ウィンドウの設定](../images/en/sensors/feed.webp){ .phone-shot }

*フィードとの連動*

同じタブの [FEED](../elements/feed.md) の最初の値から先頭の数値を取り出し、操作対象の MIN～MAX に適用します。リンクを読み込むたびに更新し、次の取得まで保持します。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「FEED」を選びます。

| 設定 | 機能 |
| --- | --- |
| **連動先** | 連動するタブ内の FEED |

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
