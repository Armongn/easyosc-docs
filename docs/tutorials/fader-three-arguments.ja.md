---
sources:
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/arguments.txt
checked: 3725c96f
translated: 3fc3402b
---

# ![](../images/en/add/fader.png){ .add-icon } フェーダーから 3 つの引数を送る { #a-fader-that-sends-three-arguments }

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

1 本のフェーダーから 0～360 の整数、同じ位置を表す 0～1 の小数、TRUE を毎回 1 通にまとめて送ります。

`/easyOSC/ANGLE 180 0.5 T`

## 手順 { #steps }

1. 「マイレイアウト」で EDIT をタップします。
2. 「+ 追加…」から [**FADER**](../elements/fader.md) を選びます。

    ![](../images/en/tutorials/fader-three-arguments-1.webp){ .phone-shot .below }
3. ダブルタップで設定を開きます。
4. 名前に `ANGLE` を入力するとアドレスは `/easyOSC/ANGLE` になります。
5. MIN に `0`、MAX に `360` を指定します。

    ![](../images/en/tutorials/fader-three-arguments-2.webp){ .phone-shot .below }
6. 「送信内容」の「値」をタップし、INTEGER · MIN - MAX を選びます。これで 0～360 を送ります。
7. 「+ 引数」→「値」で 2 個目を追加します。0～1 の正規化のままにします。
8. 「+ 引数」→ TRUE (T) を選びます。

    ![](../images/en/tutorials/fader-three-arguments-3.webp){ .phone-shot .below }
9. 「更新」、EDIT の順にタップして編集を終えます。

中央で `/easyOSC/ANGLE 180 0.5 T`、上端で `/easyOSC/ANGLE 360 1.0 T` が送られます。

![](../images/en/tutorials/fader-three-arguments-4.webp){ .phone-shot .below }

フェーダーの固定引数は毎回送られます。ボタンでは[送信のタイミング](../osc/messages.md#when-a-message-goes)を指定できます。
