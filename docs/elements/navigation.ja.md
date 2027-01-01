---
sources:
  - easyOSC/Views/EditControlPopup.Navigation.cs
  - easyOSC/Models/Navigation.cs
  - easyOSC/Lang/elements/navigation.txt
checked: e8f25a49
translated: 3fc3402b
---

# ![](../images/en/add/navigation.png){ .add-icon } NAVIGATION（ナビゲーション） { #navigation }

別のレイアウトを開き、[プレゼンテーション](../settings/lock.md#presentation)の画面を切り替えるボタンです。色、画像、文字、DMX、MIDI、センサーは [TRIGGER](trigger.md) と共通です。

## 操作方法 { #play-it }

タップで指定先に移動します。通常は該当のタブを開き、見つからなければ通知します。プレゼンテーションでロック中はレイアウトを全画面で開きます。離れた画面も非表示のタブと同様に送信を続けます。

プレゼンテーションでロック中は、**NAVIGATION ボタンを 3 秒間長押し**するとロック解除画面が開きます。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **移動先** | 指定レイアウト、ホーム（⚙️ のロックで指定したプレゼンテーションの開始画面）、戻る（直前の画面。各画面に同じボタンを複製可能） |
| **名前** | 空欄ならホーム、戻る、レイアウト名などの移動先を表示。AUTO で自動名に復帰 |
| **OSC を送信** | 初期状態はオフで画面切り替えのみ。オンなら TRIGGER と同様に送信 |

レイアウトを改名してもリンクとホームの指定は追従します。

!!! note "無料版の制限"
    追加には easyOSC Pro が必要です。無料版でも配置済みのボタンは動作します。
