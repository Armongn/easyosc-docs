---
sources:
  - easyOSC/MainPage.Add.cs
  - easyOSC/Controls/LayoutHostView.cs
  - easyOSC/Models/ControlCatalog.cs
checked: bef98358
translated: 3fc3402b
---

# ![](../images/en/add/grid.png){ .add-icon } コントロールのグリッド { #grid-of-controls }

<div class="element-top" markdown>
![コントロールのグリッド](../images/en/elements/grid.webp){ .element-shot }
[![列数と行数の設定](../images/en/elements/grid-size.webp){ .window-part }](../images/en/elements/grid-size.webp)
</div>

同じ種類のエレメントを最大 12 列 × 12 行にまとめて配置します。フェーダー群、トリガーの盤面、ノブの列などをどの版でも作れます。

## 追加方法 { #add-it }

1. [EDIT](../layouts/edit-bar.md) で「+ 追加…」→「コントロールのグリッド…」を選びます。
2. 列数と行数（各 1～12）を指定して「次へ」をタップします。初回は 4 × 2 で、次回起動時も前回のサイズを記憶します。
3. 「4 × 2 グリッド…」などの一覧から種類を選びます。排他トグルは通常のトグルの下にあります。

最初の空き位置でタブ幅を等分し、左上から行ごとに 1、2、3… と名前が付きます。全選択状態なのでそのまま移動や [一括編集](../tips/multiple-selection.md)ができます。

## 配置できる種類 { #what-a-grid-holds }

[TRIGGER](trigger.md)、[TOGGLE](toggle.md)、[FADER](fader.md)、[KNOB](knob.md)、[WHEEL](wheel.md)、[X/Y PAD](xy-pad.md)、[POLAR PAD](polar-pad.md)、[色](colour.md)、[TIMECODE](timecode.md)、[テキスト](raw-text.md)、[KEYS](keys.md) です。ほかの種類は 1 個ずつ追加します。

それぞれ独立して送信、移動、削除できます。排他トグルは一組のままで、点灯するのは 1 個だけです（[TOGGLE](toggle.md#exclusive-toggles)）。

!!! note "無料版の制限"
    KEYS のグリッドには easyOSC Pro が必要です。
