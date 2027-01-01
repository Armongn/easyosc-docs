---
sources:
  - easyOSC/MainPage.xaml
  - easyOSC/Lang/windows/main.txt
checked: 87affaa8
translated: 3fc3402b
---

# 編集バー { #the-edit-bar }

![編集バーと選択バー](../images/en/editors/edit-bar.webp){ .phone-shot }

[EDIT](edit.md) では下部に 2 本のバーが出ます。⌃ で上部に移動し、⌄ で戻します。

## 編集バー { #the-edit-bar }

![編集バー](../images/en/editors/edit-bar-strip.webp){ .bar-shot }

EDIT 中は常に表示されます。

| ボタン | 動作 |
| --- | --- |
| + 追加… | [追加メニュー](#the-add-menu)でエレメントを追加 |
| **保存** | 保存済みであることを確認。変更は自動保存されます。 |
| **名前を付けて保存…** | 別名でコピーを保存 |
| **↶** | 最後の変更を[取り消す](../tips/undo.md)。長押しして上の ↷ へ滑らせると[やり直す](../tips/undo.md#redo) |

## 追加メニュー { #the-add-menu }

「+ 追加…」で「コントロールを追加」が全画面で開きます。右上の 2 アイコンでタイル（初期表示）とリストを切り替えます。表示方法は記憶されます。タップで配置し、長押しで種類ごとの[デフォルト設定](../tips/element-defaults.md)を開きます。各項目の詳細は[エレメント一覧](../elements/index.md)をご覧ください。

![追加メニューのリスト表示](../images/en/editors/add-list.webp){ .phone-shot .pair } ![追加メニューのタイル表示](../images/en/editors/add-tiles.webp){ .phone-shot .pair }

## 選択バー { #the-selection-bar }

![選択バー](../images/en/editors/selection-bar.webp){ .bar-shot }

選択中は編集バーの上に表示されます。

| ボタン | 動作 |
| --- | --- |
| 名前 | 選択したエレメント名または個数 |
| **✎** | ダブルタップと同様に [EDIT ウィンドウ](edit-window.md) を開く |
| **▢** | 四角と丸を切り替え。長押しで[角の丸み](../tips/rounded-corners.md)を調整 |
| **⊙** | 点灯（標準）なら最初に触れた指を保持。消灯なら[一列まとめて操作](../tips/sweep-a-row.md)できます。 |
| **V\|H** | フェーダーの縦横を切り替え |
| **⧉** | 選択範囲を複製 |
| **+** | 次にタップした項目を[選択範囲](../tips/multiple-selection.md)に追加 |
| **🗑** | 選択範囲を削除 |
