---
sources:
  - easyOSC/Views/EditControlPopup.Ip.cs
  - easyOSC/Lang/elements/ip.txt
checked: 2f9df336
translated: 3fc3402b
---

# ![](../images/en/add/ip.png){ .add-icon } IP（IP アドレス） { #ip }

<div class="element-top" markdown>
![IP](../images/en/elements/ip.webp){ .element-shot }
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/ip-misc.webp){ .window-part }](../images/en/elements/ip-misc.webp)
</div>

複数の [TCP](tcp.md) ボタンで 1 つのアドレスを共有します。プロジェクターの交換やマトリクスのネットワーク変更時も、ここだけ直せば全ボタンに反映されます。自身は送信しません。

## レイアウト上の動作 { #on-the-layout }

アドレスを表示します。通常モードで触れても変化せず、EDIT でのみ変更できます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **アドレス** | TCP ボタンの宛先。ネットワークスキャンで機器を探すか、取得ボタンで ⚙️ の OSC や DMX のアドレスを選択 |
| **ポートも変更** | ポート番号も一括指定 |
| **レイアウトの TCP ボタン** | 最初は全 TCP ボタンが未選択。チェックしたものだけに適用し、「すべて」で全選択 |

## 連動するボタンの指定方法 { #which-buttons-follow-it }

![レイアウト上の TCP ボタン一覧](../images/en/elements/ip-edit.webp){ .phone-shot }

- レイアウトの TCP ボタン一覧でチェックします。
- または各 TCP ボタンの「その他の設定」で IP エレメントによる指定をオンにします。複数あれば名前で選びます。
- EDIT で TCP ボタンを IP にドラッグしても設定できます（[手順](../tips/drop-onto.md)）。

連動中はボタン下部にアドレスが表示され、個別欄がグレーになり「PROJECTORS が設定」などと表示されます。対象の IP がない場合は自分のアドレスを使う旨が表示されます。

アドレスは各ボタンにも書き込まれるため旧版でも動作し、IP を削除しても最後のアドレスが残ります。
