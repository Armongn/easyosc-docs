---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Controls/SensorSectionView.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } 超音波 DOPPLER { #ultrasound-doppler }

![EDIT ウィンドウの設定](../images/en/sensors/ultrasound-doppler.webp){ .phone-shot }

*手の速度*

スピーカーから一定の超音波を出し、手に反射した音をマイクで拾います。手を近づけると高く、離すと低くなります。測るのは手の動きです。機種によっては動作しません。

**操作対象**　[FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md)、または「軸 · 個別」に設定したパッド、COLOUR、[SPHERE](../elements/sphere.md) の 1 軸。

## 設定 { #its-settings }

エレメントの [EDIT ウィンドウ](../layouts/edit-window.md)で「センサー」から「超音波 DOPPLER」を選びます。

| 設定 | 機能 |
| --- | --- |
| 方式 · 速度 | 静止時は 50 %。近づくと上がり、離れると下がります。両端が最大速度で、止めると 50 % に戻ります。 |
| 方式 · 位置 | 有効化時の 50 % から速度を積算。接近で上昇、離すと下降します。両端までの距離は「範囲」、ずれを 50 % に戻す速さは「戻り」で指定します。 |
| **周波数** | 発信音。19～20 kHz は多くの人には聞こえません。-90 dB 付近のままなら端末で除去されているので 18 kHz を試します。聞こえる人もいます。 |
| **音量** | 大きいほど反射が強くなります。高めから始め、測定が不安定になる手前まで下げます。 |
| **感度** | 弱い反射への感度。手を動かしても無反応なら上げ、手がなくても反応するなら下げます。 |
| **GATE** | 環境音との差。勝手に動くなら上げ、遅い動きを拾わなければ下げます。 |
| **スムージング** | 反応を少し遅らせて値を安定させます。 |
| **MAX 速度** | 両端に達する速度。ゆっくりなら約 30 cm/s、速い動きなら約 100 cm/s |
| **範囲** | 位置モードで 50 % から端までの手の移動距離 |
| **戻り** | 位置モードで静止中に毎秒 50 % へ戻る割合。0 % ではずれがそのまま残ります。 |

発信音は端末のメディア音量に従います。音量 0 では音が出ず、エレメントも動きません。

ベータ版の機能です。

!!! note "無料版の制限"
    自作エレメントへの割り当てには easyOSC Pro が必要です。
