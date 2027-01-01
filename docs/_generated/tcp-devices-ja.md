| 機器 | 種類 | ボタンの機能 | 標準ポート |
| --- | --- | --- | --- |
| ![](../images/en/tcp/custom.png){ .add-icon } **カスタム (プロファイルなし)** | 入力した文字列をそのまま TCP で受け取る機器 | カスタムメッセージを送信 | 23 |
| ![](../images/en/tcp/pjlink.png){ .add-icon } **PJLink** | 各社の PJLink 対応プロジェクター | シャッター (AV ミュート) · 電源 · 入力 | 4352 |
| ![](../images/en/tcp/httpcommand.png){ .add-icon } **HTTP コマンド (汎用)** | HTTP の GET、POST、PUT を受け付ける機器。必要に応じて本文も送信 | GET · POST · PUT | 80 |
| ![](../images/en/tcp/lightwaremx2.png){ .add-icon } **Lightware MX2** | 映像マトリクス | 入力を出力に切り替え · 入力を複数の出力に切り替え · プリセットを呼び出す · 出力をロック · 出力をミュート | 6107 |
| ![](../images/en/tcp/videohub.png){ .add-icon } **Blackmagic Videohub** (BETA) | 映像ルーター | 入力を出力に切り替え · 入力を複数の出力に切り替え · 出力をロック | 9990 |
| ![](../images/en/tcp/hyperdeck.png){ .add-icon } **Blackmagic HyperDeck** (BETA) | 映像の収録・再生機器 | 再生 / 停止 · 録画 / 停止 · 停止 · 次のクリップ · 前のクリップ · クリップへ移動 · ループ再生 · プレビュー: 入力を表示 | 9993 |
| ![](../images/en/tcp/vmix.png){ .add-icon } **vMix** (BETA) | ライブ映像ミキシングソフト | カット · フェード · 入力をプレビューへ · 入力をプログラムへ · オーバーレイ オン / オフ · 録画 / 停止 · 配信 / 停止 · フェード・トゥ・ブラック · タイトルのテキスト · 入力の音量 · 入力の音声 オン / オフ · 入力の再生 / 一時停止 | 8099 |
| ![](../images/en/tcp/companion.png){ .add-icon } **Bitfocus Companion** (BETA) | ボタンをグリッド状に配置して操作するソフト | ボタンを押す · ボタンを押したまま (down / up) · 左に回す · 右に回す · ボタンのテキスト · カスタム変数 | 8000 |
| ![](../images/en/tcp/resolume.png){ .add-icon } **Resolume Arena / Avenue** (BETA) | プロジェクションマッピング・VJ ソフト | クリップを再生 · 列を再生 · レイヤーをクリア · すべてクリア · レイヤーをバイパス · レイヤーをソロ · レイヤーのマスター · コンポジションのマスター · テンポ | 8080 |
| ![](../images/en/tcp/pixera.png){ .add-icon } **PIXERA** (BETA) | メディアサーバー | タイムラインの再生 / 一時停止 · タイムラインを停止 · キューへ · 最初のタイムラインを開始 | 1400 |
| ![](../images/en/tcp/panasonic.png){ .add-icon } **Panasonic** | パナソニックのプロジェクター | 電源 · シャッター · 入力 · 映像をフリーズ | 1024 |
| ![](../images/en/tcp/barcopulse.png){ .add-icon } **Barco (Pulse)** | Pulse 対応の Barco プロジェクター | 電源 · シャッター · 入力 | 9090 |
| ![](../images/en/tcp/barcolegacy.png){ .add-icon } **Barco (旧型、バイナリ)** | 旧型の Barco プロジェクター。コマンドに対する応答なし | シャッター · ランプ | 43680 |
| ![](../images/en/tcp/datapathfx4.png){ .add-icon } **Datapath Fx4** | ビデオウォールコントローラー | 優先入力 · 設定を呼び出す · 機器を再起動 | 80 |
| ![](../images/en/tcp/obs.png){ .add-icon } **OBS** (BETA) | WebSocket サーバー経由で操作する配信・録画ソフト（[手順](../tutorials/obs.md)） | 録画 · 録画を一時停止 · 配信 · 仮想カメラ · シーンをプログラムへ · シーンをプレビューへ (スタジオモード) · トランジション (スタジオモード) · 音声ソースをミュート · シーンのソースを表示 · メディア: 再生 · メディア: 一時停止 · メディア: 最初から再生 · メディア: 停止 · リプレイバッファーを保存 · 録画フォルダーを表示 · OBS のホットキー | 4455 |
