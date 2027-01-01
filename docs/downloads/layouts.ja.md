---
sources:
  - easyOSC/Lang/windows/settings.txt
  - easyOSC/Services/TcpControl.cs
checked: a95411be
toc_left: true
category_icon: material/view-dashboard-outline
hide:
  - toc
translated: 3fc3402b
---

# レイアウト { #layouts }

easyOSC ですぐに使えるレイアウトです。アプリ本体は「[ソフトウェア](software.md)」にあります。

## レイアウトをインポートする { #import-a-layout }

ファイルをダウンロードして読み込み、タブに配置します。

1. easyOSC を使う端末か PC で、以下の `.zip` をダウンロードします。
2. ⚙️ →「レイアウト」→「レイアウトファイルをインポート…」で `.zip` を選びます。画像も取り込まれます。
3. タブを長押ししてレイアウトを選びます（[タブの選択と並べ替え](../tips/organise-tabs.md)）。

!!! note "無料版の制限"
    レイアウトファイルのインポートには easyOSC Pro が必要です。

## MADRIX DECK { #madrix-deck }

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MADRIX DECK](files/madrix-deck.jpeg)
</div>
<div class="patch-words" markdown>
MADRIX の各 16 エフェクトを持つ 2 デッキを操作します。ピッチ、クロスフェーダー、マスター、STROBE、FREEZE、RESET に対応。制作者の [Antoine Planchais](https://www.instagram.com/planchais.antoine/){ target=_blank } さんに感謝します。

[Madrix_Deck.zip をダウンロード](files/Madrix_Deck.zip){ .md-button }
</div>
</div>

---

## OBS REMOTE { #obs-remote }

<div class="patch" markdown>
<div class="patch-shot" markdown>
![OBS REMOTE](files/obs-remote.jpeg)
</div>
<div class="patch-words" markdown>
プラグインなしで OBS Studio 28 以降を操作します。録画、一時停止、配信、仮想カメラ、2 系統のミュート、3 シーン、リプレイ、トランジションに対応し、OBS の状態に合わせてボタンが点灯します。

1. OBS の「ツール」→「WebSocket サーバー設定」でサーバーを有効にし、「接続情報を表示」を開きます。
2. easyOSC 下部の IP にアドレスを入力すると全ボタンに反映されます。パスワードも [EDIT ウィンドウ](../layouts/edit-window.md) で[一括設定](../tips/multiple-selection.md)できます。
3. シーン名が異なる場合は各 SCENE ボタンの設定で選び直します（[TCP](../elements/tcp.md)）。

[OBS_REMOTE.zip をダウンロード](files/OBS_REMOTE.zip){ .md-button }
</div>
</div>

---

## MEDIA PLAYER { #media-player }

<div class="patch" markdown>
<div class="patch-shot" markdown>
![MEDIA PLAYER](files/media-player.jpeg)
</div>
<div class="patch-words" markdown>
Bluetooth で PC の再生・一時停止、前後の移動、音量、上下、全画面を操作できます。マウス用のトラックパッドもあります。先に端末を PC に接続してください（[⚙️ Bluetooth](../settings/bluetooth.md)）。

[MEDIA_PLAYER.zip をダウンロード](files/MEDIA_PLAYER.zip){ .md-button }
</div>
</div>

---

## BAND FILTER { #band-filter }

<div class="patch" markdown>
<div class="patch-shot" markdown>
![BAND FILTER](files/band-filter.jpeg)
</div>
<div class="patch-words" markdown>
木目調の 8 バンドイコライザーです。63 Hz～5 kHz の 7 帯域とレベル、エンコーダー 2 個、RESET を備えます。フェーダーはフォーカス保持がオフで、親指 1 本で[カーブ全体を描けます](../tips/sweep-a-row.md)。画像で外観を変える例にもなります。

[BAND_FILTER.zip をダウンロード](files/BAND_FILTER.zip){ .md-button }
</div>
</div>
