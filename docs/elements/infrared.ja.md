---
sources:
  - easyOSC/Controls/IrRemoteView.cs
  - easyOSC/Views/EditControlPopup.InfraRed.cs
  - easyOSC/Lang/elements/infrared.txt
checked: 87affaa8
translated: 3fc3402b
---

# ![](../images/en/add/infrared.png){ .add-icon } INFRARED（赤外線） { #infrared }

<div class="element-top" markdown>
![赤外線](../images/en/elements/infrared.webp){ .element-shot }
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/infrared-misc.webp){ .window-part }](../images/en/elements/infrared-misc.webp)
</div>

端末の赤外線送信機や Bluetooth で、会場のテレビやプロジェクターを操作します。初期名 REMOTE は表示専用です。

赤外線送信機がない端末では Bluetooth で始まります。

## 操作方法 { #play-it }

電源、入力、数字、矢印と OK、音量、チャンネル、ソース、再生を操作できます。VOL、CH、矢印は長押しで繰り返します。

メーカー不明なら全メーカーを試す機能を使います。短く押すと普及順に約 20 秒で全コードを送り、終了を表示します。再度押すと最初からです。長押しなら 1 秒に 1 社ずつ名前を表示して試します。テレビが反応したときに離すとメーカーが分かります。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| 赤外線 / Bluetooth | Bluetooth ではキーボードとしてペアリングします（[⚙️ Bluetooth](../settings/bluetooth.md)）。矢印、OK、EXIT、数字は通常キー、残りはメディアキーを使います。入力切り替えなど該当キーのない操作はグレー表示です。メーカー、種類、リピート設定はありません。待機中は受信できず電源を入れられない機種があります。 |
| **カテゴリー** | TV、PROJECTOR、VCR、DVD、SAT、AMP、HIFI、DVD-T、AUX（全メーカー） |
| **メーカー** | 種類別のメーカー一覧を名前順で表示。選択中の位置で開き、メーカー名や型番で全種類を検索できます。検証状況も表示します。テレビは Hisense（65A7HQTUK）、Samsung、TCL、Panasonic で確認済み。プロジェクター（Barco、Panasonic、Epson、Sony、NEC、Optoma、BenQ など）は公開資料に基づき未検証です。メーカーと方式ごとに 1 台分（例 Epson PROJECTOR）を用意し、各キーは最も多くの資料で一致したコードを使います。 |
| **長押し時のリピート間隔** | VOL、CH、矢印の長押し間隔（ミリ秒）。NEC 方式の標準は 110、最小は 80 |
| **ブロック** | 入力・電源、数字、ナビゲーション、音量・チャンネル、ソース、再生、プロジェクター（BLANK、FREEZE、PATTERN、AUTO、ASPECT、ZOOM、FOCUS）を選択。プロジェクターでは数字の代わりにソースと専用操作を表示 |

上端にメーカー名を表示します。コードのないキーも配置を維持してグレー表示します。ZOOM と FOCUS は長押しで繰り返します。

反応がない場合は、赤外線送信機がないか、ほかのアプリによる赤外線の使用を端末が許可していない旨が表示されます。
