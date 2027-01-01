---
sources:
  - easyOSC/Controls/FinderView.cs
  - easyOSC/Controls/FixturePresetView.cs
  - easyOSC/Views/EditControlPopup.Fixture.cs
  - easyOSC/Lang/elements/fixture.txt
checked: 87affaa8
translated: 3fc3402b
---

# ![](../images/en/add/fixture-test.png){ .add-icon } FIXTURE TEST（灯体テスト） { #fixture-test }

<div class="element-top" markdown>
![FIXTURE TEST](../images/en/elements/fixture-test.webp){ .element-shot }
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/fixture-test-misc.webp){ .window-part }](../images/en/elements/fixture-test-misc.webp)
</div>

端末で DMX のチャンネルと灯体の対応を調べ、各機能を個別にテストします。OSC は使いません。[⚙️ DMX](../settings/dmx.md) で指定した [Art-Net](../glossary.md#art-net) または [sACN](../glossary.md#sacn) へ送信し、DMX がオフなら送信しません。

設定の「種類」で 2 つの使い方を切り替えます。

## タイプ · テスト { #type-finder }

左でユニバース、右でチャンネルを指定します。[ENCODER](encoder.md) と同じ二重リングで、外側は 1 目盛りで 1、内側は 10 変わります。数値はタップで入力もできます。

| 操作部 | 機能 |
| --- | --- |
| [ユニバース](../glossary.md#universe)のバー | 送信中のチャンネルを塗りつぶして表示 |
| **チャンネル数** | 1、3 または任意の数（1～256） |
| **値** | 1 チャンネル時の送信レベル（0～255） |
| 色 | 3 チャンネル時の色、順序（RGB、GRB、BGR など）、調光、虹色とそのアニメーション |
| **ON / OFF** | 右上で送信を切り替え |

チャンネルを回して灯体が点灯したところがアドレスです。

リングは最大でも高さの半分です。下の設定が収まらないときは上下にドラッグしてスクロールし、左右で調整します。新規作成時は最小サイズです。

設定画面で虹色のアニメーションを選びます。「その他の設定」で ENCODER と同様に内側のステップ（10）、外側の微調整（1）、1 周の目盛り数を設定します。

## タイプ · 灯体 { #type-fixture }

灯体の DMX チャートに従い、各機能を個別に操作できます。

| 操作部 | 対象 |
| --- | --- |
| パッド | 両方に対応する灯体のパンと[チルト](../sensors/tilt.md)を [16 ビット](../glossary.md#16-bit)で操作 |
| カラー欄 | 全セルを同色に設定。複数セルの灯体では虹色やグラデーションも可能 |
| バー | その他の各チャンネルをメーカーの名称で表示し、0～255 で操作。上下でスクロール、左右またはタップで調整 |

モデルは種類（スポット、プロファイル、ビーム、ウォッシュ、ストロボ、バー、PAR）、OPEN FIXTURE LIBRARY（メーカー名や灯体名で検索）、自作から選びます。手動作成では 1 行につき 1 チャンネルのアドレス（先頭は 1）と名前を入力します。PAN、TILT、R G B W、DIMMER、FINE を自動認識します。ファイルからのインポートも可能です。DMX チャートで表示する機能にチェックを入れます。

## テスト範囲 { #its-range }

どちらの種類でも複数の灯体をまとめてテストできます。

| 設定 | 機能 |
| --- | --- |
| **既定の開始** | 最初の灯体のユニバースとチャンネル |
| 台数指定 | 連続してテストする灯体数 |
| 終点指定 | 終了チャンネルまでの全灯体 |
| 間隔（ユニバース・チャンネル） | 灯体間の空き |
| 512 を超えた場合 | 次のユニバースに続けるか 512 で終了 |
| 開始位置と灯体数を表示 | 本体上で値をドラッグするか、左右をタップして 1 段階ずつ変更 |

入力中に「24 チャンネル、1～24」のように範囲が表示されます。

!!! note "無料版の制限"
    1 個まで。2 個目には easyOSC Pro が必要です。
