---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-phone-clock.png){ .add-icon } 時計 { #phone-clock }

![EDIT ウィンドウの設定](../images/en/sensors/phone-clock.webp){ .phone-shot }

*現在時刻*

端末の現地時刻にタイムコードのレートとオフセットを適用します。SENSOR ON で時刻を表示し、PLAY で送信します。OFF ではタイムコード自身の時間を使います。

対象は [TIMECODE](../elements/timecode.md) のみです。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「時計」を選びます。

| 設定 | 機能 |
| --- | --- |
| **OFFSET** | 端末の時刻に加算します。`-01:00:00:00` で 1 時間前、空欄で現在時刻です。 |

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
