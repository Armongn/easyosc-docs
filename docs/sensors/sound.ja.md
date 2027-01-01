---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-sound.png){ .add-icon } 音 { #sound }

![EDIT ウィンドウの設定](../images/en/sensors/sound.webp){ .phone-shot }

*周波数帯の音量（dB）*

周囲の音をマイクで拾い、フィルターで帯域を絞り、選んだ測定値でエレメントを動かします。録音はせず、アプリの表示中だけ測定します。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。[TRIGGER](../elements/trigger.md) と [TOGGLE](../elements/toggle.md) にも使えます。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「音」を選びます。

| 設定 | 機能 |
| --- | --- |
| **スペクトラム** | リアルタイムの音の分布。線をドラッグして帯域を指定 |
| **フィルター** | ローパスは CUTOFF 以下、ハイパスはそれ以上、ベルは下限と上限の中間が中心。ノッチは指定帯域を除外（例、歌声を除いた伴奏）、バンドは指定帯域だけを急峻に切り出します。 |
| 周波数帯（下限・上限） | フィルターの対象範囲 |
| 測定 · レベル | フィルター通過後のピーク値（dB） |
| 測定 · 平均 | 帯域全体のエネルギー（dB）。ピーク値より安定 |
| 測定 · HIT | キックや手拍子でしきい値を急に超えると 100 % に跳ね上がり、下降設定に従って戻ります。ヒットごとに TRIGGER は押され、TOGGLE は反転します。 |
| 測定 · PITCH | 音が最も大きい周波数の位置。帯域下端が 0 %、上端が 100 % |
| **しきい値** | 未満の音を 0 % にして環境音を除外 |
| **最大レベル** | 100 % に対応する音量 |
| 上昇・下降の平滑化 | 立ち上がりと戻りの遅さ。0 % で即時、下降を 30 % にするとキックの反応を少し保ちます。 |
| **HOLD-OFF** | ボタンの変化後に音を無視する時間。しきい値付近でのちらつきを防ぎます。 |

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
