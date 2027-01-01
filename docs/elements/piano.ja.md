---
sources:
  - easyOSC/Controls/PianoView.cs
  - easyOSC/Controls/PianoSectionView.cs
  - easyOSC/Models/Piano.cs
  - easyOSC/Lang/elements/piano.txt
checked: 589f3750
translated: 3fc3402b
---

# ![](../images/en/add/piano.png){ .add-icon } PIANO（ピアノ） { #piano }

<div class="element-top" markdown>
![PIANO](../images/en/elements/piano-keyboard.webp){ .element-shot }
</div>

[レイアウト](../layouts/edit.md)に 1～4 オクターブの鍵盤を配置し、MIDI で音符、OSC と DMX で音符と強さを送ります。

## 操作方法 { #play-it }

- 複数の指で和音を弾けます。
- 鍵の下側ほど強い音になります。
- 指を滑らせると通過した鍵が順に鳴ります。
- − と + で 1 オクターブずつ上下し、間に開始オクターブ（例 OCTAVE 3）が表示されます。

横長なら左から右、縦長なら下から上へ音が高くなります。[FADER](fader.md) と同じく編集バーの **V|H** で向きを変えます。

押したままタブを離れるとすぐに音が止まります。

## 送信内容 { #what-it-sends }

=== "MIDI"

    作成時はオンです。押すと強さをベロシティとしてノートオン、離すとノートオフを [easyOSCNode](../node/index.md) 経由で指定チャンネルに送ります。

=== "OSC"

    作成時はオンです。「OSC アドレス」で音の指定方法を選びます。

    | OSC アドレス | 中央のドの送信例 |
    | --- | --- |
    | **全体で1つ** | `/easyOSC/PIANO 60 0.75` のように音番号、強さの順で送り、離すと `60 0` |
    | **鍵盤ごとに1つ** | `/easyOSC/PIANO/60 0.75` のように番号をアドレス末尾に付け、引数は強さだけ |

    ほかのエレメントと同様、音番号と強さの引数は変更できます。

=== "DMX"

    チャンネルを指定すると有効になります。開始位置から 1 鍵 1 チャンネルで強さを 0～255、離すと 0 で送ります。1 オクターブに 12 チャンネル必要です。

## EDIT での設定 { #its-settings-in-edit }

![オクターブ数、開始オクターブ、音名の設定](../images/en/elements/piano-edit.webp){ .phone-shot }

図はオクターブ 3 から 2 オクターブ、音名は英字表示です。

<div class="clear"></div>

| 設定 | 機能 |
| --- | --- |
| **オクターブ** | 1～4 |
| **開始オクターブ** | − と + で変更。新規鍵盤はドから始まり、オクターブ 4 の先頭は中央のド（MIDI 60）です。既存の鍵盤の開始音は維持されます。 |
| **音名の表記** | ドレミまたは英字（A B C） |
| **鍵盤の音名** | なし、各ドのみ、すべて |
| **音の強さ** | 指の位置で決める場合は下ほど強くなり、固定なら常に同じ強さです。 |
| **指を滑らせると各鍵盤が鳴る** | オフなら離すまで最初の音を保持 |
| **エレメントに − と +** | オクターブ変更ボタンを表示 |
| **離す** | OSC と DMX で離した後に 0 まで下がる時間（最大 10 秒）と下降カーブ。MIDI は楽器側の余韻を使うため、離すとすぐノートオフになります。 |

![リリースの設定と右下がりのカーブ](../images/en/elements/piano-release.webp){ .phone-shot .below }
