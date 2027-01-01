---
sources:
  - easyOSC/Platforms/Windows/MainPage.RightClick.cs
  - easyOSC/Platforms/Windows/TcpFunctionsPanel.cs
  - easyOSC/Platforms/Windows/PcLockPage.cs
  - easyOSC/Models/WheelTurn.cs
checked: 2d755c65
translated: 3fc3402b
---

# Windows 版 easyOSC { #easyosc-for-windows }

![編集中のレイアウトと左側の機器の機能一覧](../images/en/windows/functions.webp){ .pc-shot }

端末と同じ[レイアウト](../layouts/edit.md)、エレメント、設定をウィンドウで使えます。ここではマウスとキーボードでの操作を紹介します。ダウンロードは「[ソフトウェア](../downloads/software.md)」、各版の新機能は[変更履歴](../changelogs-windows.md)をご覧ください。

<div class="clear"></div>

## 初回起動 { #the-first-start }

初回のみ端末を使ってロックを解除します。

1. Windows 版を起動すると QR コードが表示されます。
2. easyOSC Pro 2.0.1 以降の端末で ⚙️ → [NODE](../settings/node.md) →「NODE のペアリング」→「QR をスキャン」を選びます。
3. 端末に表示されたコードを入力し、「ロック解除」を押します。以後このコンピューターでは解除状態が維持されます。

## マウスホイール { #the-wheel }

フェーダー、ノブ、ホイールの上でマウスホイールを回します。

| 操作 | 1 ノッチの変化量 |
| --- | --- |
| そのまま | 2 % |
| Ctrl を押しながら | 0.2 % |
| Shift を押しながら | 4 % |
| [ENCODER](../elements/encoder.md) の上 | 1 ステップ |

## 右クリック { #the-right-click }

タブではパラメーター、メディア、エクスポート、名前を付けて保存、レイアウトの削除を選べます。タブの追加と削除は即座に反映されます。

![タブの右クリックメニュー](../images/en/windows/tab-menu.webp){ .pc-shot }

レイアウト上ではタブの設定を開いたり、クリックした位置にエレメントを追加したりできます。EDIT 中のエレメントでは編集、複製、削除ができます。

「[メディア](../layouts/media.md)」の画像では画像メニューが開きます。

<div class="clear"></div>

## 長押しとドラッグ { #press-and-hold-drag }

- タブやレイアウト、追加メニューの項目を長押しすると端末と同じメニューが開きます。
- ⋮⋮ をドラッグしてリストを並べ替えます。メディアの画像はタブ、画面、フォルダーへドラッグできます。

## 機器の機能 { #functions }

EDIT 中にレイアウトを右クリックし、「機器の機能…」で左側に一覧を開きます。

1. 機器とアドレスを選びます。既存の [TCP](../elements/tcp.md) ボタンがあれば自動入力されます。
2. SNIFF で機器に問い合わせ、入力やプリセットを名前で取得します。
3. 行を TCP ボタンにドラッグして機能を割り当てます。空き領域にドロップすると設定済みのボタンが作成されます。

行、ボタンの順にクリックしても設定できます。[Ctrl+Z](../tips/undo.md) で元に戻します。

## キーボード { #the-keyboard }

Ctrl+E で EDIT、↶ のある全ウィンドウで Ctrl+Z と Ctrl+Y、各エレメントは 1 文字で追加できます。「[キーボードショートカット](../tips/keyboard-shortcuts.md)」をご覧ください。

## 端末用のレイアウト { #screen }

タブを右クリックし、「パラメーター…」→「画面」で端末を選ぶかサイズを入力します。端末と同じ縦横比で表示されます。
