---
sources:
  - easyOSC/Views/EditControlPopup.xaml
  - easyOSC/Lang/windows/edit.txt
checked: 87affaa8
translated: 3fc3402b
---

# EDIT ウィンドウ { #the-edit-window }

![フェーダーの EDIT ウィンドウ](../images/en/editors/edit-window.webp){ .phone-shot }

EDIT でエレメントをダブルタップすると開きます。どの種類でも項目の順序は共通で、使わない項目は表示されません。

| 項目 | 内容 |
| --- | --- |
| **名前** | エレメント名。通常は[アドレス](../osc/messages.md#the-address)にも使われます。 |
| 色 | 基本色と塗り、文字、アクセント、枠線の個別設定（[カラーピッカー](colour-picker.md)） |
| 種類ごとの設定 | [LFO](../elements/lfo.md) のテンポ、[STACK](../elements/stack.md) のキューリスト、[TCP](../elements/tcp.md) ボタンの機器など |
| **OSC** | [送信内容](../osc/messages.md)、MIN、MAX、デフォルト、アドレス指定、学習 |
| **Bluetooth** | 対応するエレメントが Bluetooth でコンピューターに送る内容 |
| **DMX** | ユニバース、チャンネル、16 ビット（初期はオフ）。使用中のチャンネルはタブ名とともに赤で表示。タブにないレイアウトとの重複は別に表示（[⚙️ DMX](../settings/dmx.md)） |
| [**MIDI**](../glossary.md#midi) | NODE 経由で送る CC またはノート |
| **センサー** | 「センサーの軸に割り当て」で選択。パッドや SPHERE は「端末の動きに割り当て」、TIMECODE は「センサーに割り当て」（[コンパスの例](../tutorials/wheel-on-compass.md)） |
| **その他の設定** | 個別センサースイッチ、[**RESET**](../elements/reset.md) 時の動作、離すと戻る、フォーカスの保持、OSC フィードバック |

先頭に種類とアイコンがあります。隣の ⇄ で同じ系列（[TRIGGER](../elements/trigger.md) と [TOGGLE](../elements/toggle.md)、[FADER](../elements/fader.md) と [KNOB](../elements/knob.md) と [WHEEL](../elements/wheel.md)、[X/Y PAD](../elements/xy-pad.md) と [POLAR PAD](../elements/polar-pad.md)）に変更できます。名前、メッセージ、パッチ、MIDI、色、位置はそのままです。↶ で元に戻り、キャンセルですべて破棄します（[種類の変更](../tips/change-to.md)）。

多くの種類では右上の「セット」をオンにするとエレメントだけがウィンドウに重なって表示され、変更をその場で確認できます。

下部の「更新」で確定、「キャンセル」で破棄します。センサーは編集中も反応し、キャンセルすれば元の設定に戻ります。

## 学習 { #learn }

「アドレスを指定」の隣にある「学習」は開いている間だけ[受信ポート](../settings/osc.md#port-and-root-path)を監視します。ソフトからメッセージを送り、その行をタップするとアドレスと引数を取得します。

- 受信した型（INTEGER、FLOAT など）を使用
- [FADER](../elements/fader.md)、KNOB、XY パッドは受信値から MIN と MAX を設定
- [TRIGGER](../elements/trigger.md) は押したときに送る値を設定
- [TOGGLE](../elements/toggle.md) は受信値を ON、もう一方を OFF に設定

「OSC フィードバックを受信」がオンになります。キャンセルですべて取り消せます。複数選択なら学習値も手入力と同様に扱い、フィードバックと同じくステップで連番を付けます。

## 複数選択 { #several-elements }

複数選択して開けば一括で設定できます（[手順](../tips/multiple-selection.md)）。

## 新規作成時の設定 { #every-new-element-alike }

種類ごとに新規作成時の設定も変更できます（[デフォルト設定](../tips/element-defaults.md)）。
