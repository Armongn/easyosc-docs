---
sources:
  - easyOSC/Controls/SphereView.cs
  - easyOSC/Lang/elements/sphere.txt
  - easyOSC/Lang/windows/edit.txt
checked: c8d15ec5
translated: 3fc3402b
---

# ![](../images/en/add/sphere.png){ .add-icon } SPHERE（スフィア） { #sphere }

<div class="element-top" markdown>
![SPHERE](../images/en/elements/sphere.webp){ .element-shot }
[![EDIT ウィンドウの OSC 設定](../images/en/elements/sphere-osc.webp){ .window-part }](../images/en/elements/sphere-osc.webp)
[![EDIT ウィンドウの「その他の設定」](../images/en/elements/sphere-misc.webp){ .window-part }](../images/en/elements/sphere-misc.webp)
</div>

球を 3 次元で回して、3D ソフト上の物体、ムービングライト、カメラの向きを操作します。

## 操作方法 { #play-it }

| ジェスチャー | 動作 |
| --- | --- |
| 1 本指 | 手のひらで球を転がすように回転 |
| 2 本指 | 画面に垂直な軸を中心にひねる |
| フリック | 自由回転がオンなら慣性で回り、徐々に停止 |
| ダブルタップ | 位置のリセットが有効なら滑らかに初期位置に戻る |

## 送信内容 { #what-it-sends }

設定画面で 2 方式から選びます。

| モード | 送信内容 |
| --- | --- |
| **3D SPHERE** | 指定した回転順序で X、Y、Z の角度を送信。標準は -180～180° を 0～1 に変換 |
| **4D SPHERE** | 回転全体をクォータニオン W、X、Y、Z で表し、ジンバルロックを回避。3D ソフト向け。標準は -1～1 の生値 |

標準ではすべての値を 1 通にまとめます。形式は「[OSC メッセージ](../osc/messages.md#the-values-form)」をご覧ください。

## EDIT での設定 { #its-settings-in-edit }

| 設定 | 機能 |
| --- | --- |
| **デフォルト** | 初期位置と [RESET](reset.md) やダブルタップで戻る位置。球を回すか角度を入力 |
| **軸をロック** | 指での回転を禁止する軸。センサーでは回転可能 |
| **自由回転** | トラックボールのように転がり、フリック後も回転。リングは目印として残ります。 |
| **ダブルタップで位置をリセット** | ダブルタップで滑らかに初期位置に戻る |
| 回転をリセット | 初期位置を回転なしに戻す |

## DMX とセンサー { #dmx-and-sensors }

| | |
| --- | --- |
| **DMX** | 3D は指定順に 1 軸 1 チャンネルで計 3。4D は各成分を 0～255 に変換し、受信側に合わせ WXYZ または XYZW の 4 チャンネルに送信。[⚙️ DMX](../settings/dmx.md) を参照 |
| **センサー** | [**回転**](../sensors/rotation.md) を割り当てると端末に追従し、指では回せなくなります。名前の帯が SENSOR ON / OFF です。 |
