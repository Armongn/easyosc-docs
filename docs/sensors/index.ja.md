---
sources:
  - easyOSC/Models/SensorRig.cs
  - easyOSC/Lang/windows/sensors.txt
checked: c8d15ec5
translated: 3fc3402b
---

# センサー { #sensors }

端末を傾けてフェーダーを動かしたり、向きを変えてホイールを回したりできます。エレメントの [EDIT ウィンドウ](../layouts/edit-window.md) で「センサー」を開きます。フェーダー、ノブ、ホイールは「センサーの軸に割り当て」、パッドと [SPHERE](../elements/sphere.md) は「端末の動きに割り当て」、ボタンと [TIMECODE](../elements/timecode.md) は「センサーに割り当て」をタップして選びます。非搭載のセンサーはグレー表示になります。

| センサー | 測定対象 | 動作 |
| --- | --- | --- |
| ![](../images/en/sensors/icon-accelerometer-x.png){ .add-icon } [**加速度センサー X**](accelerometer-x.md) | 左右の傾き | 端末を左右に傾ける |
| ![](../images/en/sensors/icon-accelerometer-y.png){ .add-icon } [**加速度センサー Y**](accelerometer-y.md) | 前後の傾き | 上端を奥や手前に傾ける |
| ![](../images/en/sensors/icon-accelerometer-z.png){ .add-icon } [**加速度センサー Z**](accelerometer-z.md) | 画面の表裏 | 画面を上にしてから裏返す |
| ![](../images/en/sensors/icon-gyroscope-x.png){ .add-icon } [**ジャイロスコープ X**](gyroscope-x.md) | チルトの速度 | 前後に傾ける速さに反応し、止めると中央に戻る |
| ![](../images/en/sensors/icon-gyroscope-y.png){ .add-icon } [**ジャイロスコープ Y**](gyroscope-y.md) | パンの速度 | 左右に振る速さに反応し、止めると中央に戻る |
| ![](../images/en/sensors/icon-gyroscope-z.png){ .add-icon } [**ジャイロスコープ Z**](gyroscope-z.md) | ロールの速度 | ハンドルのように回す速さに反応し、止めると中央に戻る |
| ![](../images/en/sensors/icon-heading.png){ .add-icon } [**方位 (相対)**](heading.md) | 基準からの回転角 | ジャイロで POINT 0 からの回転角を測る |
| ![](../images/en/sensors/icon-compass.png){ .add-icon } [**コンパス**](compass.md) | 磁北から 0～360° | 磁北から時計回りに端末の向きを測る |
| ![](../images/en/sensors/icon-magnetic-field.png){ .add-icon } [**磁場**](magnetic-field.md) | 手に持った磁石 | 磁石を近づけるほど値が上がり、手を止めると安定する |
| ![](../images/en/sensors/icon-light.png){ .add-icon } [**照度**](light.md) | 照度（lx） | 前面の照度センサーで MIN～MAX の明るさを測る |
| ![](../images/en/sensors/icon-ultrasound-doppler.png){ .add-icon } [**超音波 DOPPLER**](ultrasound-doppler.md) | 手の速度 | スピーカーから出した超音波の反射をマイクで拾う。手を近づけると周波数が上がり、離すと下がる |
| ![](../images/en/sensors/icon-sound.png){ .add-icon } [**音**](sound.md) | 周波数帯の音量（dB） | マイクで周囲の音を拾う |
| ![](../images/en/sensors/icon-feed.png){ .add-icon } [**FEED**](feed.md) | フィードとの連動 | 同じタブの [FEED](../elements/feed.md) の最初の値から先頭の数値を読み、対象の MIN～MAX に適用 |
| ![](../images/en/sensors/icon-lfo.png){ .add-icon } [**LFO**](lfo.md) | LFO との連動 | 同じタブの [LFO](../elements/lfo.md) の拍に同期。連動時にコピーしたカーブを個別に使用 |
| ![](../images/en/sensors/icon-tilt.png){ .add-icon } [**傾き**](tilt.md) | 画面上を転がる球 | 2D（[X/Y PAD](../elements/xy-pad.md)、[POLAR PAD](../elements/polar-pad.md)）。水平で中央。加速度の 2 軸で移動方向と距離を決定 |
| ![](../images/en/sensors/icon-aim.png){ .add-icon } [**エイム**](aim.md) | パンとチルト | 2D（[X/Y PAD](../elements/xy-pad.md)、[POLAR PAD](../elements/polar-pad.md)）。ジャイロで左右のパンと上下のチルトを検出 |
| ![](../images/en/sensors/icon-rotation.png){ .add-icon } [**回転**](rotation.md) | チルト、パン、ロール | 3D（[SPHERE](../elements/sphere.md) と [色](../elements/colour.md) の RGB）。加速度とジャイロで X（赤）、Y（緑）、Z（青）軸の回転を取得。球も端末と一緒に回転 |
| ![](../images/en/sensors/icon-phone-clock.png){ .add-icon } [**時計**](phone-clock.md) | 現在時刻 | [TIMECODE](../elements/timecode.md) 専用。端末の現地時刻にレートとオフセットを適用 |

本番中の切り替えには、個別の SENSOR ON / OFF（「このコントロールにセンサースイッチを追加」）か、タブ全体を切り替える [センサー](../elements/sensors.md) を使います。

手順は「[ホイールにコンパスを割り当てる](../tutorials/wheel-on-compass.md)」をご覧ください。

!!! note "無料版の制限"
    自作エレメントでは加速度センサー（X、Y、Z、傾き）、コンパス、エイム、回転が使えます。内蔵タブではジャイロも使えます。ほかのセンサーの割り当てには easyOSC Pro が必要です。
