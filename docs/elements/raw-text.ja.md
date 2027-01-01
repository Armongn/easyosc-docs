---
sources:
  - easyOSC/Lang/elements/string.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/raw-text.png){ .add-icon } RAW TEXT（テキスト） { #raw-text }

<div class="element-top" markdown>
![テキスト](../images/en/elements/raw-text.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/raw-text-osc.webp){ .window-part }](../images/en/elements/raw-text-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/raw-text-misc.webp){ .window-part }](../images/en/elements/raw-text-misc.webp)
</div>

あらかじめ入力したコマンドやキュー名を OSC 文字列または卓の専用ポート宛てのプレーンテキストで送ります。初期名は STRING です。

## 操作方法 { #play-it }

タップすると送信します。

## 送信内容 { #what-it-sends }

ボタン名は表示専用で、送信されません。

=== "OSC（RAW TEXT オフ）"

    | 設定 | 機能 |
    | --- | --- |
    | **パス** | 必須。⚙️ のルートパスを使わず独自に指定します。空欄なら送信しません。 |
    | **送信する STRING** | 入力どおりの文字列を引数として送信 |

=== "テキスト、OSC ではない"

    | 設定 | 機能 |
    | --- | --- |
    | **テキスト** | オンなら卓の専用ポートに生のバイト列を送信 |
    | **送信するコマンド** | 下で指定したポートにプレーンテキストとして送信 |
    | ポート | 空欄ならアプリの OSC ポートを使用 |
    | **改行コード** | 通常は CR+LF。改行がないと実行を待ち続ける機器もあります。「なし」では本文だけを送信 |

「送信内容」に「ポート 7000 にテキスト GO 12」などと表示されます。テキストやパスが足りなければ送信されない旨が表示されます。
