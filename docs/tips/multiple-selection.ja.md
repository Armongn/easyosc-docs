---
sources:
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Controls/OscArgumentsView.cs
  - easyOSC/Lang/windows/main.txt
  - easyOSC/Lang/windows/arguments.txt
checked: 87affaa8
translated: 3fc3402b
---

# 複数のエレメントをまとめて編集する { #edit-several-elements-at-once }

!!! tip "ヒント"
    便利な操作やショートカットを紹介します。詳しくは[マニュアル](../index.md)をご覧ください。

8 本のフェーダーに `CH_1`～`CH_8` の名前、共通の色、DMX チャンネル 1～8、個別のキュー番号をまとめて設定する例です。

## 複数選択 { #select-them }

EDIT で次のいずれかを行います。

- グリッドの空き領域から枠を描いて囲みます。
- エレメント上からでも、指を半秒止めてから枠を描けます。
- [選択バー](../layouts/edit-bar.md#the-selection-bar)の **+** をタップし、順にエレメントをタップします。

![](../images/en/tips/multiple-selection-1.webp){ .phone-shot }

選択順に番号が付きます。枠の場合は上の行から左→右の順です。⚙️ の「[その他](../settings/misc.md)」でなぞった順にもできます。枠を描くと + がオンになり、次の枠は選択末尾に追加されます。選択済みの項目をタップすると外れます。EDIT を一度終了すると単一選択に戻ります。

## 一括設定 { #set-them }

![](../images/en/tips/multiple-selection-2.webp){ .phone-shot }

[選択バー](../layouts/edit.md#the-selection-bar)の ✎ をタップします。選択した全コントロールの編集と表示されます。ダブルタップではその 1 個だけが対象です。

![](../images/en/tips/multiple-selection-3.webp){ .phone-shot }

OK で共通の設定画面が開きます。

<div class="clear"></div>

| 設定 | 複数選択時の動作 |
| --- | --- |
| **名前** | 選択順に連番。`CH_` なら `CH_1`、`CH_2`、`CH_#_L` なら `CH_1_L`、`CH_2_L`。ステップは毎回 1 で始まり、10 にすると `CH_1`、`CH_11`、`CH_21` と続きます。 |
| 色 | 全項目に適用 |
| **DMX チャンネル** | 指定位置から必要なチャンネル数ずつ順に割り当て（1、2、3…） |
| 固定の整数・小数 | 開始 10、ステップ 1 なら 10、11、12… |
| **アドレスを指定** | `#` が連番に変わります。`/cue/#` なら `/cue/1`、`/cue/2`… |
| **点灯させる値** | 最初は入力値、以降はステップずつ加算 |

異なる引数は非表示になり、その旨が表示されます。「全てに同じリスト」を選んで置き換えを確定すると、全項目に表示中のリストが適用されます。

「更新」で選択範囲に反映します。

引数の詳細は「[OSC メッセージ](../osc/messages.md#several-elements-at-once)」をご覧ください。
