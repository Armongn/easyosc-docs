---
sources:
  - easyOSC/Models/ChangeTo.cs
  - easyOSC/Views/EditControlPopup.Kind.cs
  - easyOSC/Lang/windows/edit.txt
checked: 1d98bdda
translated: 3fc3402b
---

!!! tip "ヒント"
    便利な操作やショートカットを紹介します。詳しくは[マニュアル](../index.md)をご覧ください。

# エレメントの種類を変更する { #change-an-element-into-another }

フェーダーをノブに変える場合も作り直す必要はありません。[EDIT ウィンドウ](../layouts/edit-window.md) の先頭行で「⇄ 種類を変える」をタップし、種類を選びます。

| 変更できる組み合わせ | 動作 |
| --- | --- |
| [TRIGGER](../elements/trigger.md) と [TOGGLE](../elements/toggle.md) | 押す、離すが ON、OFF に対応 |
| [FADER](../elements/fader.md)、[KNOB](../elements/knob.md)、[WHEEL](../elements/wheel.md) | 同じ値をスライドまたは回転で操作 |
| [X/Y PAD](../elements/xy-pad.md) と [POLAR PAD](../elements/polar-pad.md) | X、Y が角度と距離に対応 |

名前、メッセージ、パッチ、MIDI、色、位置、アドレスは維持されます。使わなくなった設定も残るので、元の種類に戻せば復元されます。↶ で元に戻し、「キャンセル」で変更をすべて破棄します。
