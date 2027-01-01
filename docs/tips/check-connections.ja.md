---
sources:
  - easyOSC/Lang/windows/settings.txt
checked: 966406cc
translated: 3fc3402b
---

!!! tip "ヒント"
    便利な操作やショートカットを紹介します。詳しくは[マニュアル](../index.md)をご覧ください。

# 本番前の接続チェック { #check-before-the-show }

![本番前](../images/en/tips/check-connections.webp){ .phone-shot }

⚙️ 上部の「接続を確認」でまとめて確認します。「本番前」に確認事項が並び、灰色のランプが結果に応じて赤、オレンジ、緑に変わります。

| 項目 | 確認内容 |
| --- | --- |
| OSC | 送信の有無と各アドレスの応答。電源を切った直後の PC も判別できるよう約 10 秒間確認 |
| DMX | 送信中またはオフ |
| NODE | 接続中、一時停止、未接続 |
| Bluetooth | 接続済み、待機中、未使用 |
| 低遅延 Wi-Fi | オンまたはオフ（⚙️「[その他](../settings/misc.md)」） |
| バッテリー | 残量、充電中、残量低下 |

OSC は [UDP](../glossary.md#udp) を使用し、メッセージ自体への受領確認はありません。機器が応答してもソフトが受信しているとは限りません。相手側の動作まで確認してください。
