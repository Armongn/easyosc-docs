---
sources:
  - easyOSC/Models/ControlCatalog.cs
  - easyOSC/Lang/windows/edit.txt
checked: c0ee6cf3
translated: 3fc3402b
---

# ![](../images/en/add/sensors.png){ .add-icon } SENSORS（センサー） { #sensors }

<div class="element-top" markdown>
![SENSORS スイッチ](../images/en/elements/sensors.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/sensors-osc.webp){ .window-part }](../images/en/elements/sensors-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/sensors-misc.webp){ .window-part }](../images/en/elements/sensors-misc.webp)
</div>

タブ上でセンサーを割り当てた全エレメントを一括で有効・無効にします。各タブに 1 個置けます。

測定内容と設定は「[センサー](../sensors/index.md)」をご覧ください。

## 操作方法 { #play-it }

タップでオンにするとセンサーで動き、オフにすると指で操作できます。デフォルトで開始時と [RESET](reset.md) 時の状態を決めます。

## 個別スイッチとの関係 { #with-the-elements-own-switches }

「このコントロールにセンサースイッチを追加」で各エレメントに SENSOR ON / OFF を付けられます。個別スイッチがない場合はタブの SENSORS に従い、それもなければ常時有効です。

割り当て方は[コンパスの手順](../tutorials/wheel-on-compass.md)をご覧ください。

!!! note "無料版の制限"
    一括スイッチの追加には easyOSC Pro が必要です。無料版で使える[センサー](../sensors/index.md)も確認できます。
