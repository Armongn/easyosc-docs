---
sources:
  - easyOSC/Controls/RssView.cs
  - easyOSC/Views/EditControlPopup.Feed.cs
  - easyOSC/Lang/elements/feed.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/feed.png){ .add-icon } FEED（フィード） { #feed }

<div class="element-top" markdown>
![FEED](../images/en/elements/feed.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/feed-osc.webp){ .window-part }](../images/en/elements/feed-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/feed-misc.webp){ .window-part }](../images/en/elements/feed-misc.webp)
</div>

インターネットからニュース、天気、スコア、予定、JSON の値などを取得して表示・送信します。

## 操作方法 { #play-it }

指定した間隔で自動取得します。タップするとすぐに取得します。

## 読み込めるデータ { #what-it-reads }

フィードのアドレスには `https` で始まる RSS、Atom、JSON Feed、JSON、XML、テキスト、CSV、カレンダー（`.ics`）、ウェブページを指定します。取得時にはインターネット接続が必要です。

形式を AUTO にすると毎回自動判別します。テキスト、カレンダー、ページなどを選ぶとその形式で読みます。

失敗時には「10 秒間応答なし」「HTTPS が必要」「2 MB 超過」などの理由が表示されます。

## 送信内容 { #what-it-sends }

各「値」には JSON の値、記事のタイトルや本文などを 1 つずつ割り当てます。STRING は原文（標準）、FLOAT は最初の数値（なければ 0）、INTEGER はその数値を丸めた整数です（[OSC メッセージ](../osc/messages.md#the-values-form)）。

| 設定 | 機能 |
| --- | --- |
| **読み取り間隔** | 取得間隔（1、5、15、60 分） |
| **タップで送信** | オンなら表示は更新しつつタップ時のみ送信。オフなら内容の変化時とタップ時に送信 |
| **アドレスにタイトルを追加** | 各値の名前をアドレス末尾に付け個別送信。例 `/FEED/temperature 16.3` |
| **タイトルを表示** | 各値を名前の下に、記事の本文を見出しの下に表示 |

## DMX { #dmx }

最初の数値を MIN（0）～MAX（255）の範囲で取得ごとに送ります。「タップで送信」がオンならタップ時のみです。[**16-BIT**](../glossary.md#16-bit) は 2 チャンネル使います。[⚙️ DMX](../settings/dmx.md) を参照してください。

!!! note "無料版の制限"
    1 個まで。2 個目には easyOSC Pro が必要です。
