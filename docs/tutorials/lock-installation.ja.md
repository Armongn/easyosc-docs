---
sources:
  - easyOSC/Views/LockChoicesView.cs
  - easyOSC/Views/LockDevicePage.cs
  - easyOSC/Lang/windows/lock.txt
checked: 7158d788
translated: 3fc3402b
---

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

# ![](../images/en/icons/lock.png){ .add-icon } 常設用にアプリをロックする { #lock-the-app-for-an-installation }

美術館、会議室、店舗などに端末を常設する場合、指定したタブだけ、またはタブなしのプレゼンテーションを全画面で表示できます。PIN で解除するまで EDIT は使えません。

## 事前に画面を作る { #before-make-it-yours }

自分の[レイアウト](../layouts/edit.md)に背景とエレメントを配置します。「[自分の画像を背景にする](background-image.md)」と「[メディア](../layouts/media.md)」をご覧ください。

## ロックする { #lock-it }

1. ⚙️ の「ロック」を開きます。

    ![ロックの設定項目](../images/en/tutorials/lock-installation-1.webp){ .phone-shot .below }
2. 上部でタブを選び、来場者に見せるものだけにチェックを入れます。プレゼンテーションではタブを隠し、ホーム画面から [ナビゲーション](../elements/navigation.md) ボタンで移動します（[プレゼンテーションの設定](../settings/lock.md#presentation)）。
3. タブ表示では ⚙️ の表示をオフにすると設定が隠れます。プレゼンテーションでは常に非表示です。
4. 送信設定で OSC、DMX、Bluetooth の必要な項目を選びます。ロック時と毎回の起動時に有効になります。
5. 完全にロックする場合は easyOSC をホームアプリに設定し、アプリの固定も有効にします。ホームと履歴ボタンが無効になります。
6. PIN 欄と確認欄に同じ 4～8 桁の数字を入力します。

    ![PIN の入力](../images/en/tutorials/lock-installation-2.webp){ .phone-shot .below }
7. 下部の「ロック」をタップします。

## 解除する { #unlock-it }

タブ（プレゼンテーションでは NAVIGATION ボタン）を 3 秒長押しし、ロック解除を選んで PIN を入力すると元の状態に戻ります。

!!! warning "PIN を忘れないようにしてください"
    忘れた場合は PIN を忘れたときの項目に表示される端末コードをサポートへ送ります。ほかの復旧方法はアプリデータの消去のみで、レイアウトも消えます。事前に書き出しておいてください。

全項目は ⚙️ の「[ロック](../settings/lock.md)」をご覧ください。
