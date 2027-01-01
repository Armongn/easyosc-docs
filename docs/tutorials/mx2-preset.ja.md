---
sources:
  - easyOSC/Services/TcpControl.cs
  - easyOSC/Lang/elements/tcp.txt
checked: c8d15ec5
translated: 3fc3402b
---

!!! abstract "チュートリアル"
    順を追って設定していきます。各項目の詳しい説明は[マニュアル](../index.md)をご覧ください。

# ![](../images/en/add/tcp.png){ .add-icon } MX2 マトリクスのプリセットを呼び出す { #recall-a-preset-of-an-mx2-matrix }

[TCP](../elements/tcp.md) ボタンから Lightware MX2 映像マトリクスのプリセットを呼び出し、入出力の組み合わせをワンタップで切り替えます。

1. 自作の[レイアウト](../layouts/edit.md)で EDIT →「+ 追加…」→ TCP を選びます。
2. ダブルタップして機器に **Lightware MX2** を選びます。

    ![機器に Lightware MX2 を選択](../images/en/tutorials/mx2-preset-1.webp){ .phone-shot .below }
    ポートは 6107 です。
3. 端末のネットワークから検索するか、宛先にアドレスを入力します。
4. アクションでプリセットの呼び出しを選びます。

    ![プリセットを呼び出すアクション](../images/en/tutorials/mx2-preset-2.webp){ .phone-shot .below }
    プリセット名を選びます。SNIFF でマトリクスから入出力とプリセットの名前を取得できます。
5. 名前は `SHOW 1` などとします。表示専用で、OSC を使わずマトリクスに直接送信します。
6. 「更新」、EDIT の順にタップします。

ボタンをタップするとプリセットを呼び出し、送信済み、応答なし、到達不能などの結果を表示します。設定画面の「今すぐ問い合わせ」で現在の入出力の接続を確認できます。
