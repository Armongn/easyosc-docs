---
sources:
  - easyOSC/Lang/windows/sensors.txt
  - easyOSC/Services/SensorService.cs
checked: c0ee6cf3
translated: 3fc3402b
---

# ![](../images/en/sensors/icon-compass.png){ .add-icon } ホイールにコンパスを割り当てる { #rig-a-sensor-to-an-element-a-compass-on-the-wheel }

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

端末の向きに合わせて [**WHEEL**](../elements/wheel.md) を回し、磁北から時計回りに 0～360° を示します。

## 手順 { #steps }

1. 「マイレイアウト」で EDIT をタップします。
2. 「+ 追加…」からホイールを選びます。
3. ホイールをダブルタップして設定を開きます。
4. 名前に `HEADING` と入力します。
5. 「センサー」→「センサーの軸に割り当て」で「[**コンパス**](../sensors/compass.md)」を選びます。

    ![](../images/en/tutorials/wheel-on-compass-1.webp){ .phone-shot .below }
6. 「更新」、EDIT の順にタップして編集を終えます。

    ![](../images/en/tutorials/wheel-on-compass-2.webp){ .phone-shot .below }

端末を水平に持って向きを変えるとホイールが追従し、動くたびに `/easyOSC/HEADING` に値を送ります。

![](../images/en/tutorials/wheel-on-compass-3.webp){ .phone-shot .below }

!!! tip "測定を安定させるには"
    コンパスは地磁気を使うのでスピーカーや鉄骨トラスに影響されます。磁北と真北の差は地域により数度から 20° 以上です。

## オンとオフを切り替える { #switch-it-on-and-off }

スイッチがないと常時有効です。本番中に切り替えるには次の方法があります。

- ホイールの設定で「このコントロールにセンサースイッチを追加」をオンにするとホイール上にスイッチが出ます。
- タブに SENSORS を追加すればタブ全体のセンサーを一括操作できます。

!!! note "無料版の制限"
    無料版でも自作エレメントにコンパスを割り当てられます。ほかの対応状況は[センサー一覧](../sensors/index.md)をご覧ください。

次は[OSC と DMX の同時送信](osc-and-dmx.md)です。

## 動画で確認 { #video-tutorial }

端末での操作を紹介します。英語の手順が下に表示され、触れた場所に琥珀色の輪が出ます。

<video class="tutorial-video" controls loop muted playsinline preload="metadata" src="../../../videos/en/wheel-on-compass.mp4"></video>
