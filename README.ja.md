# PQViewer Band/DOS

[English](README.md) · [Stable版](https://mfukudaqed.github.io/PQViewer_Band_DOS/)

OpenMX の電子状態計算で得られるバンド構造、状態密度（DOS・PDOS）、unfolded band を、同じブラウザ上で比較・解析し、論文用の図を作成する科学可視化アプリケーション。

## 主な機能

- **Band / DOS**：並列表示・単独表示、複数系列、表示順・凡例・配色・線種・マーカーの個別設定。
- **PDOS・Unfolding**：選択した成分の合算、metadata group・元素・原子・軌道による選択、散布図・強度マップ・両者の重ね合わせ、カラーバー。
- **解析**：バンドギャップ・VBM/CBM、DOS/PDOSのエネルギー積分、エネルギー基準の補正、マーク点の差分。
- **図の調整**：軸・目盛り・グリッド・ゼロ線・凡例・パネルラベル、Band/DOS間のエネルギー軸同期、図サイズ、色テーマ、数式表記。
- **共通UI**：3DXR・2Dmap・Lineと同系列の操作体系。Quick Accessの並べ替え、検索、Basic / Advanced / Expert、コンパクトな設定パネルとタッチ対応レイアウト。
- **出力**：Band+DOS、Bandのみ、DOSのみのPNGと倍率設定。Config JSONによる描画条件の保存・復元。

## 対応ファイル

| 分類 | 形式 |
|---|---|
| バンド構造 | OpenMX `*.BAND`、`*.BANDDAT*` |
| 状態密度 | `*.DOS.*`、`*.PDOS.*` |
| Unfolded band | `*.unfold_totup`、`*.unfold_totdown`、`*.unfold_orbup`、`*.unfold_orbdown` 等の既存対応形式 |
| 補助情報 | OpenMX input（`*.dat`等）、対応metadata JSON |
| 描画条件 | ViewerのConfig JSON |

具体的なレイアウトとmetadataの有無によって読み取り方が変わる。ファイル形式一覧とTutorialは起動画面から確認できる。

## 使い方

1. HTTP/HTTPSでViewerを開く。ローカルで試す場合は、このディレクトリで次を実行してブラウザから開く。

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1
   ```

   `http://127.0.0.1:8000/`

2. Openまたはドラッグ＆ドロップでデータを読み込む。ファイル管理のReloadはブラウザのファイルアクセス権に依存する。
3. Control Panelで表示モード・系列・軸・解析・体裁を設定する。Quick Accessは利用頻度に合わせて編集できる。
4. ExportでPNGまたはConfig JSONを保存する。ショートカットはViewer内から参照できる。

データ処理と描画はブラウザ内で行う。Remote Openの利用には、別途そのデータの取得経路・権限が必要。既存の補助ツールは `tools/` に収録。

## 開発とライセンス

表示パネルを科学処理から分離し、既存の解析・描画処理と設定の互換性を維持する。設計書は [docs/common-ui-design.ja.md](docs/common-ui-design.ja.md)。

Mozilla Public License 2.0（[LICENSE](LICENSE)）。第三者フォント等のライセンスは同梱の通知を参照。
