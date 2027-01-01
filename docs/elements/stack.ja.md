---
sources:
  - easyOSC/Controls/StackSectionView.cs
  - easyOSC/Lang/elements/stack.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/stack.png){ .add-icon } STACK（スタック） { #stack }

<div class="element-top" markdown>
![STACK](../images/en/elements/stack.webp){ .element-shot }
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/stack-misc.webp){ .window-part }](../images/en/elements/stack-misc.webp)
</div>

押すたびに次の行を実行するキューリストです。各行でフェーダーをフェードしたり、トグルを点灯したり、[FIXTURE TEST](fixture-test.md) の状態を呼び出したりできます。ボタンに行数が表示されます。

## 操作方法 { #play-it }

押すと次の行に進みます。リセットボタンを表示すると左右 1 対 2 に分かれ、左の [**RESET**](reset.md) で停止して表示を消せます。

## キューリスト { #the-cue-list }

![送信内容とキューリスト（フランス語）](../images/en/elements/stack-edit.webp){ .phone-shot }

EDIT でダブルタップすると 1 キュー 1 行の一覧が開きます。下の「+ 追加」で新規エレメントかタブ上のエレメントへの参照を追加します。

| エレメントの場所 | 動作 |
| --- | --- |
| タブ上（緑の参照） | タブに残り、STACK と指の両方で操作可能 |
| STACK 内（赤） | STACK の中だけにあり、タブには表示されない |

各行の ⋯ から、参照を残してタブに配置、STACK から出してタブに配置、リンク解除（タブに残す）、STACK 内に移動（タブから消す）を選べます。ハンドルを長押ししてドラッグで並べ替えます。

## 各行の設定 { #a-line }

| 設定 | 機能 |
| --- | --- |
| **GO** | 押したとき、前行の終了後、前行と同時、または GO（次の押下待ち）を選びます。押すたびに次の GO が始まり、再生中の行も続きます。ボタンに次の番号（例 GO 2 / 5）を表示し、RESET で先頭に戻ります。 |
| 動作 | トリガーの押す・離す・両方、トグルの状態、レベルなど |
| 時間、MIN、MAX、カーブ | フェードの長さ、開始値、終了値、形 |
| **WAIT** | 実行前の待ち時間 |
| **キャプチャ** | FIXTURE TEST の現状を保存し、行の実行時に復元します。「状態を編集」で実際に動かしながら変更し、キャンセルで元に戻します。 |

センサーが割り当てられていても、その行の再生中は STACK が優先されます。終了後にセンサーに戻ります。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **実行中に押したとき** | 実行中に押した場合の停止、無視、再開（先頭から）を選択 |
| すべて展開・折りたたみ | 各行を詳細表示または 1 行表示 |
| **RESET ボタンを表示** | 左 1/3 に RESET を表示 |
| **最後の GO の後で止める** | オフなら最後の GO の次に先頭から再生。オンなら RESET まで停止 |
