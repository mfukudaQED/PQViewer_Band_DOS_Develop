# PQViewer Band/DOS 共通UI設計書

2026-12-24 / Develop候補。3DXR・2Dmap・Lineとの操作体系を揃える。既存のバンド構造・DOS・unfoldingの科学処理の再実装ではない。

## 1. 基準と完成条件

- 現行公開 Band/DOS: `49674a4644b39fd7c04a1d89022e84c4eb42ebb1`。単一HTML、静的331 ID・293操作要素（button/input/select/textarea）、動的系列管理・ヘルプ・ポップアウト・リモート読込を含む。
- UI基準: 3DXR Develop `493144d0bdc79dd5e833d9a48cd92a43ab36ba17`、2Dmap Develop `5c48e6710f77c0763fafa04debbb8719e7bac1fe`、Line `5eb9ca855f7b6c06a77c92c65ef6383d079ae50b`。実際の共通モジュール、アイコン、色、寸法を移植する。
- Stableのソース・公開Pages、従来版の固定成果物は変更しない。Developは独立候補。Legacy保存元候補は上記公開Band/DOS commit。リポジトリ新設・push・Pages公開とは分離。
- [Research Management](https://chatgpt.com/space/page_6b117a9bfea081918dfd7a251c8441bd)のProduction First・科学的正当性・Git運用を遵守。

## 2. 共通UI仕様

| 領域 | 共通仕様 |
|---|---|
| 起動カード | プロット領域幅に揃うカード、PQViewer logo、Jost Bold 700タイトル、概要、Tutorial / Formats / Open。既存の空データ初期状態を維持し、操作の案内を表示する。自動読込やデータ系列と競合させない。 |
| 読込後 | 成功した読込でカードを縮小。PCはロゴ・タイトル・アイコンの1行、スマホはタイトルを省略。失敗時に読込済みと表示しない。 |
| プロット | Band + DOS、Band only、DOS only、分割線、zoom/pan、マーク、図サイズと描画用余白・スクロールを維持する。統一UIのため科学図を変更しない。 |
| 上部 | キーボードショートカット、Control Panel。独立したMarked Pointsと既存ポップアウトへの導線を維持。 |
| 下部 | Open / View / Exportの共通アイコン。PNG（Combined/Band/DOS）と倍率、Config JSONを元の処理へ接続する。スマホは必要に応じ折りたたむ。 |
| Control Panel | 垂直アイコン列、検索、Basic / Advanced / Expert、初期Quick Access。スマホはプロット優先。 |
| Quick Access | 42px角丸タイル、最大2行ラベル、カテゴリ付きAvailable、ドラッグ並べ替え/追加/削除、Doneでブラウザ保存、Cancelで破棄。Band/DOS独自storage key。 |
| 入力 | PCは14px基準2em（28px目安）、UIフォントに比例。タッチ44pxを目標。値の見切れ・重なりを避ける。 |
| 階層 | 見出し・実行ボタン・入力欄を区別。独立タブ帯、All内に主要区切り、C1のlegend付き枠で小項目をまとめる。Show/Enableは詳細に埋もれない。 |
| ヘルプ | 既存の説明・ヘルプ・Tourを継承。重複したHelpを増やさない。 |
| Status | 既存の読込結果とエラーを保持。 |

## 3. 科学機能の継承チェック

| 機能 | 維持する内容 |
|---|---|
| File / Data | Open、drag/drop、File System Access対応ブラウザのファイルハンドルとReload/Clear/個別操作、URL query/remote open、OpenMX input/metadata、Config |
| Series | Band/DOSそれぞれの表示、順番、選択、名称、Refresh、also-vary、Line/Point・色・太さ・線種・マーカー |
| PDOS | チェックした系列の合算、固有名称・atom/speciesラベル、個別表示 |
| Unfolding | ファイル/列/metadata group/ruleによるweight選択、sum、複数ファイルの自動合算、scatter/intensity map/both、カラーバー、broadening、grid、各範囲・cutoff・gamma・alpha、k/Eオフセット |
| Analysis | バンドギャップ、VBM/CBMのマーク、DOS/PDOS積分、全体・ファイル・unfoldのエネルギーゼロ基準、マークからの補正 |
| Graph | X/Y範囲、tick/minor tick、グリッド、ゼロ線、フォント、軸/K点ラベル、凡例、各パネルラベル、Band/DOS Y同期、図幅・高さ・split |
| Mouse/Marks | Zoom方向、Pan、リセット、Crosshair、マーク差分、ショートカット |
| Export | PNG combined/Band/DOSと倍率、Config JSONの出力と読込。未実装のPDF/SVG等は宣伝しない。 |
| その他 | Dark/light/custom theme、UI/plot fontの独立設定、Help/Tour、Control/Marked popout |

元の科学データ、数値値・単位・解析アルゴリズム、configの正本とネイティブイベントを維持する。新UIは既存のノードを移動・再構成し、同じ設定の二重所有を避ける。特に遅延初期化や表示モードごとの動的hidden処理、File PickerとRemote Openの互換性に留意する。外部送信・新規テレメトリを追加しない。

## 4. 作業工程

1. 現行ソースと全操作要素の棚卸し。既存機能、UIコンポーネントの対応。
2. 共通シェル/ナビ/Quick Access/Welcome/ツールバー、各設定パネルの実装。
3. 実装担当とは独立したUI/UXレビュー。PCと390/320pxの実画面、全パネル、色・フォント・区切り・操作位置・オーバーフロー、テーマを確認。
4. 独立機能レビュー。合成Band/DOS/PDOS/unfoldデータで既存版と比較し、読込、系列、解析、図とConfig出力、ショートカット、動的状態を確認。実機で未確認の項目は別記。
5. 指摘を修正して再確認。README、ライセンス、Git、独立配布候補、SSH pushコマンド。実際の公開はユーザーに委ねる。

## 5. 一次参照

- [Band/DOS baseline](https://github.com/mfukudaQED/PQViewer_Band_DOS/tree/49674a4644b39fd7c04a1d89022e84c4eb42ebb1)
- [3DXR Develop](https://github.com/mfukudaQED/PQViewer_3DXR_Develop/tree/493144d0bdc79dd5e833d9a48cd92a43ab36ba17)
- [2Dmap Develop](https://github.com/mfukudaQED/PQViewer_2Dmap_Develop/tree/5c48e6710f77c0763fafa04debbb8719e7bac1fe)

## 6. パネル構成（実装計画）

| パネル | タブ（All共通） |
|---|---|
| File / Data | Files / Import |
| Plot Manager | Display / Layout |
| Series Manager | Visibility / Band / DOS |
| Series Style | Line / Point |
| PDOS Sum | Sum |
| Unfolded Band | Source / Map / Scatter / Transform / Sum |
| Analysis | Gap / DOS integration / Energy shift |
| Axes | Shared / Band / DOS |
| Grid / Zero lines | Shared / Band / DOS |
| Legend / Labels | Band / DOS |
| Appearance | Colors / Font |
| Marks / Mouse | Mouse（Marked Pointsは独立パネル） |
| Export / Config | Image / Config |
| Status | Latest |

実際の読込状態や表示モードで使えない操作は、旧版の条件に従って無効化または説明付きで表示する。タブや詳細レベルが科学状態に影響してはならない。

## 7. 実装・レビューでの調整

- 実装担当と別に、操作性/デザイン担当、科学機能回帰担当が独立して実ブラウザで確認した。
- 初期画面のカード整列、レールと凡例の視認性、ファイル選択の重複、条件付きunfoldタブ、Export入力欄の重なり、スマホのパネル初期状態と読み込み後のキャンバス高さを修正した。
- Marked Pointsが操作を遮る問題は初期値を閉じる状態にし、タッチ時の排他的表示を調整。ポップアウトのファイルinputへの値コピーによる例外を修正し、既存の同期動作を再確認した。
- 狭幅のBand+DOS自動配置のみ、個々のプロットが潰れないようBand/DOS幅の下限を260/220 CSS pxとし横スクロールを活用する。明示した図寸法は変更しない。
- 合成データの20項目統合試験と5項目の追加機能確認に合格。最後の初期マーク状態変更は7項目で再確認。BANDのHartree→eV変換、ギャップ（indirect 2 eV、direct 3 eV）、DOS積分（4、[-1,1]の定数DOS 2/eV）、PDOS和（4）を検証した。PNG3種類とConfig復元を確認。
- 実際の研究データ、大規模ファイルの性能、物理iPhone/Safari、File System Accessの実ファイルハンドル再読込、外部サービスの継続ポーリングは未検証。これらを試験済みとは記載しない。

## 8. Tutorial（共通UI対応）

- Welcomeカード・下部Openメニュー・File / Data → Import から開ける15ステップの日本語/英語ガイド。現在のQuick Access、プラグイン列、詳細レベル、関連する科学機能、出力に沿って実画面の対象を強調する。
- 共通配色、PC/タッチ対応、自動配置、戻る・次へ・終了・Escを維持。ガイド終了時はパネル状態を元に戻し、研究データや数値設定を変更しない。

### 2026-12-24 PC・タッチ密度とタイトルの追加修正
- 3DXR・Lineと同じ入力デバイス判定（幅760px未満、主入力がcoarse、fine入力なし）を使用する。PC・狭幅PC・マウス併用端末はフォントサイズに比例した入力欄・タブ高さ（14px時28px、18px時36px）、タッチは44px以上。ポップアウトは自身の表示幅・入力デバイスに応じて判定する。
- Jost Bold 700のASCIIサブセットをLineと統一し、Band/DOSの全字形を収録する。科学プロットと入出力・解析機能は変更しない。

### 2026-12-24 Marked Points Panel
既存の点選択・解除、最大2点の比較、全11の並び順、latest表示、通常/Unfolded点の全数値項目を保持する。Control Panelと同じ配色・フォント・密度、DifferenceのC1枠、点ごとの情報カード（ラベルと値の2列）、選択枠、点数表示を採用。PC・狭幅タッチ、既存のCtrl/Cmd-click連携ポップアウトにも対応する。

#### Marked Pointsの座標優先表示
既定では各点を比較チェック・色見本・座標（xまたはk、E）・詳細開閉だけのコンパクトな1行にする。数値は従来の10桁精度を維持。ファイル名、系列、インデックス、Latest、Unfoldedの重み・選択列などは点ごとの詳細に残す。再描画や並べ替え時に選択および開閉状態を点UIDで保持し、既存のポップアウトと比較操作も維持する。
