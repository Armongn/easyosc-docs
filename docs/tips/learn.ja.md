---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: a50051bc
translated: 3fc3402b
---

# 「学習」でソフトからアドレスを取得する { #take-an-address-from-your-program-learn }

!!! tip "ヒント"
    便利な操作やショートカットを紹介します。詳しくは[マニュアル](../index.md)をご覧ください。

ソフトから送られる OSC を使えばアドレスの手入力を省けます。

1. [⚙️ OSC](../settings/osc.md#port-and-root-path) で「受信ポート」をオンにし、ソフトの送信先ポートに合わせます。
2. EDIT でエレメントをダブルタップします。OSC の「アドレスを指定」の隣にある「学習」をタップすると受信待ちになります。
3. ソフト側のコントロールを動かします。受信内容がアドレスごとに 1 行ずつ表示されます。
4. 行をタップするとアドレスが入ります。「キャンセル」なら何も取り込みません。

送信内容もすぐに設定され、「OSC フィードバックを受信」がオンになります。編集画面をキャンセルするとすべて取り消せます。

- FADER、KNOB、XY パッドでは受信した整数や小数を同じ型の値として使い、最小値と最大値を MIN、MAX にします。XY は先頭の 2 個が X と Y です。
- TRIGGER は押したときに受信した引数を送ります。
- TOGGLE は先頭の引数を値とし、受信した値を ON、もう一方を OFF にします。
- ENCODER、COLOUR などはアドレスだけを取得します。

「点灯させる値」（[OSC フィードバックを受信](../tutorials/set-feedback.md)）の横の「学習」では、選んだ行の最初の引数を取り込みます。
