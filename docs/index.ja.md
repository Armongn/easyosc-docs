---
translated: 3fc3402b
---

# easyOSC

easyOSC を使うと、スマートフォンが操作卓になります。フェーダー、ボタン、パッドから対応ソフトに **OSC** を、照明に **DMX**（[Art-Net](glossary.md#art-net) または [sACN](glossary.md#sacn)）を送れます。

## はじめに { #start-here }

1. [インストール](getting-started/install.md)します。
2. ⚙️ でアドレスとポートを設定し、[ソフトに OSC を送ります](getting-started/connect.md)。
3. 「マイレイアウト」タブで[最初のレイアウトを作ります](getting-started/first-layout.md)。

## センサー { #sensors }

端末の[センサー](sensors/index.md)を使うと、傾きに合わせてフェーダーを動かしたり、向きに合わせてホイールを回したりできます。次の手順で割り当てます。

1. **EDIT** をタップし、エレメントをダブルタップします。
2. 「センサー」で、フェーダー、ノブ、ホイールなら「センサーの軸に割り当て」、パッドやスフィアなら「端末の動きに割り当て」、ボタンなら「センサーに割り当て」をタップし、センサーを選びます。
3. 「更新」、**EDIT** の順にタップして端末を動かします。

[ホイールにコンパスを割り当てる手順](tutorials/wheel-on-compass.md)をご覧ください。無料版でも加速度センサー、コンパス、回転はすべてのエレメントに割り当てられます。

## 詳しい使い方 { #find-out-more }

- [OSC メッセージ](osc/messages.md)では各エレメントの送信内容と変更方法をまとめて解説します。
- [⚙️ OSC](settings/osc.md) と [⚙️ DMX](settings/dmx.md) でアドレスの仕組みやスキャン方法を確認できます。
- [レイアウトと EDIT モード](layouts/edit.md)では追加、移動、サイズ変更、設定を紹介します。
- [エレメント](elements/index.md)はレイアウトに配置できる項目の一覧です。

## チュートリアル { #tutorials }

目的別の手順は[チュートリアル](tutorials/index.md)をご覧ください。

!!! note "無料版の制限"
    無料版では自作レイアウトは 1 つです。ほかの制限は各ページに記載しています。それ以外は easyOSC Pro と共通です。
