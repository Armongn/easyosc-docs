---
sources:
  - easyOSC/Controls/OscLearnWindow.cs
  - easyOSC/Views/EditControlPopup.Osc.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1dff8c84
translated: 3fc3402b
---

# 「学習」でフィードバックを設定する { #set-feedback-with-learn }

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

ソフトの信号からアドレスと値を取り込み、端末のトグルを点灯させます。

## 1. 端末で受信する { #1-the-phone-listens }

1. [⚙️ OSC](../settings/osc.md#port-and-root-path) で受信ポートを有効にして番号（例 `9000`）を控えます。
2. ソフト側から端末のアドレス（⚙️ の「このアプリについて」）とそのポートに OSC を送ります。

## 2. アドレスを学習する { #2-the-address-by-learn }

1. レイアウトに [TOGGLE](../elements/toggle.md) を置き、EDIT でダブルタップします。
2. OSC の「アドレスを指定」の隣にある「学習」をタップし、受信待ちにします。
3. ソフト側で対象をオンにし、届いた行をタップします。トグルにアドレスが入ります。

    ![学習](../images/en/tutorials/set-feedback-1.webp){ .phone-shot .below }

## 3. 点灯させる値を学習する { #3-the-value-by-learn }

1. 「OSC フィードバックを受信」をオンにします。
2. 点灯させる値の隣の「学習」をタップし、ソフトで再度オンにして行をタップします。先頭の引数と一致すれば点灯し、ほかの値なら消灯します。
3. 「更新」をタップします。

## 4. 動作確認 { #4-check-it }

ソフトでオン・オフを切り替えます。トグルは追従し、返信はしません。詳しくは「[トグルとフェーダーでフィードバックを受け取る](feedback.md)」をご覧ください。
