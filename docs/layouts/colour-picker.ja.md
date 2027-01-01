---
sources:
  - easyOSC/Views/ColorEditorPage.xaml.cs
  - easyOSC/Views/EditControlPopup.Colour.cs
  - easyOSC/Lang/windows/colourpicker.txt
checked: c8d15ec5
translated: 3fc3402b
---

# カラーピッカー { #the-colour-picker }

![カラーピッカー](../images/en/editors/colour-picker.webp){ .phone-shot }

エレメントの [EDIT ウィンドウ](edit-window.md) で色を決めると、塗り、文字、アクセント、枠線の色見本が現れます。枠線はアクセントと同色です。各色を個別に変えられますが、基本色を選び直すと 4 色ともリセットされます。

## 色を選ぶ { #pick-a-colour }

1. 色見本をタップしてカラーピッカーを開きます。
2. 四角で彩度と明度、隣の帯で色相を選びます。明度と彩度のスライダーや `#RRGGBB` の入力も使えます。エレメントの色は A で透明度も調整できます。初期値は不透明で、透過させると `#AARRGGBB` になり、市松模様の上に色が出ます。指を離すまでは最初に触れた四角か帯だけを操作します。文字を完全に透明にすると押下・点灯中も名前が隠れ、枠線を透明にすると枠が消えます。
3. 最近使った色はタップで再選択できます。
4. 「この色を使う」をタップします。

✕ で色の指定を解除すると標準色に戻ります。

## 色のコピーと貼り付け { #copy-and-paste-a-colour }

色見本を長押しします。

- コピーすると端末のクリップボードに `#RRGGBB` 形式で入ります。
- 貼り付けるとその色が適用されます。クリップボードに色があるときだけ選べ、色も表示されます。

別のエレメントに貼り付ければ色を正確に揃えられます。
