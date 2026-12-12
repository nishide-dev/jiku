# ML論文20本から Jiku の次の図版機能を選ぶ

Issue #58 の次期レシピは、**①複数パネルの凡例スコープ、②意味を明示した区間付き曲線**の順で追加する。次期診断は、**①同一凡例の重複候補、②同一パネルの二重軸と系列・単位の対応**の順で実装する。AISTATS・ICML 2025 の固定標本20本をすべて調査し、本文の番号付き86図のうち**67図**が適格だった。共有キーは**21/67図**、同一凡例の反復は**14/67図**、推定値の不確かさを表す区間・帯・領域は**18/67図**で確認した。Dogfood は、公開表から両パネルを再構成できる **Narayan Fig. 3** を基準にし、**Micheli Fig. 2** の合成データ版で共有凡例と帯を同時に検証する。全系列の正確な実測値と再利用ライセンスがそろった公開ファイルは確認できていない（[集計方法と図別台帳](../research/58-figure-survey/README.md)）。

## 固定20本を完査し、本文86図から67図を採った

[AISTATS 2025（PMLR 258）](https://proceedings.mlr.press/v258/) と [ICML 2025（PMLR 267）](https://proceedings.mlr.press/v267/) の本会議巻で、掲載順の一意な論文ページ（583件、3,330件）から、各巻の0始まりの位置 `floor((i + 0.5) * N / 10)`（`i = 0…9`）を選んだ。各巻10本の固定標本であり、会議規模で重み付けした推計ではない。5本の調査ノートでは刊行版PDFからキャプションを拾い、レンダリング画像で本文の図を確認した。数値データまたは定量スケール付き関数を描くパネルが一つでもあれば、その番号付き図を採用する。表、概念図、定量性のない模式図・写真、付録・補足資料のみの図は対象外で、付録等は下表の本文総数にも入らない。PDFページはファイルの先頭から1始まり。本文の図番号単位で、同一特徴・図種は複数パネルにあっても一度だけ数える（[抽出・判定プロトコルと固定ID](../research/58-figure-survey/README.md)）。

| 会議・台帳 | 調査済み／固定枠 | 適格図あり／調査済み | 適格／本文図 | 本文で除外 | 論文別の適格／本文図（台帳順） |
| --- | ---: | ---: | ---: | ---: | --- |
| AISTATS [A](../research_notes/ML%20論文%20図版調査/aistats-a.md) | 5/5 | 5/5 | 19/23 | 4 | fu25a 4/6、tokmak25a 6/7、chen25c 4/4、roques25a 4/5、roy25b 1/1 |
| AISTATS [B](../research_notes/ML%20論文%20図版調査/aistats-b.md) | 5/5 | 5/5 | 13/20 | 7 | luu25a 6/8、jimenez25a 2/5、labonte25a 1/2、erginbas25a 2/3、micheli25a 2/2 |
| **AISTATS 計** | **10/10** | **10/10** | **32/43** | **11** | |
| ICML [A](../research_notes/ML%20論文%20図版調査/icml-a.md) | 4/4 | 4/4 | 16/19 | 3 | bisht25a 4/5、deng25a 5/6、gupta25d 3/3、kenyon-dean25a 4/5 |
| ICML [B](../research_notes/ML%20論文%20図版調査/icml-b.md) | 3/3 | 3/3 | 11/15 | 4 | lin25a 4/5、narayan25a 4/5、shen25i 3/5 |
| ICML [C](../research_notes/ML%20論文%20図版調査/icml-c.md) | 3/3 | 3/3 | 8/13 | 5 | wang25ak 2/3、yang25o 1/5、zhong25f 5/5 |
| **ICML 計** | **10/10** | **10/10** | **35/47** | **12** | |
| **全体** | **20/20** | **20/20** | **67/86** | **19** | |

数値目盛がなくても、本文・キャプションで実測／計算された数値系列と特定できる場合は採用した。例えば **Roques Fig. 1** の実測・再構成波形は採用し、同論文の Fig. 2 のスケールなし模式図は除外する。**Shen Figs. 1、4、5** は写真主体でも数値カラーバー付きの点群マップを含むため採用した。主要図種の重複可の再集計では、折れ線系が **AISTATS 22/32、ICML 27/35、計49/67**（マーカー付きの接続点を含み、密度曲線や散布図の回帰線だけでは加算しない）、棒が **1/32、5/35、計6/67**、散布が **6/32、1/35、計7/67**（カテゴリ点図・数値を色で示す点群マップは別扱い）だった（[Roques Figs. 1–2 の台帳](../research_notes/ML%20論文%20図版調査/aistats-a.md)、[Shen Fig. 1、PDF p. 2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/shen25i/shen25i.pdf#page=2)、[図種の図別台帳](../research/58-figure-survey/README.md)）。

## 共有キー21図と反復凡例14図が、凡例スコープを優先する根拠になる

以下は台帳の図別行を同じ規則で再集計した値。分母は適格図のうち当該特徴を判定できた図数。同一図に複数特徴があれば各行に計上する（[AISTATS A](../research_notes/ML%20論文%20図版調査/aistats-a.md)、[AISTATS B](../research_notes/ML%20論文%20図版調査/aistats-b.md)、[ICML A](../research_notes/ML%20論文%20図版調査/icml-a.md)、[ICML B](../research_notes/ML%20論文%20図版調査/icml-b.md)、[ICML C](../research_notes/ML%20論文%20図版調査/icml-c.md)）。

| 特徴 | AISTATS | ICML | 全体 | 判定不能（AISTATS／ICML） |
| --- | ---: | ---: | ---: | ---: |
| 共有キー（系列凡例または数値カラーバー） | 7/32 | 14/35 | **21/67** | 0／0 |
| └ 共有系列凡例 | 6/32 | 11/35 | 17/67 | 0／0 |
| └ 共有数値カラーバー | 2/32 | 3/35 | 5/67 | 0／0 |
| 反復凡例（同じ項目・対応を持つキーが複数パネルに出る） | 7/32 | 7/35 | **14/67** | 0／0 |
| 不確かさの区間・帯・領域（主集計） | 13/32 | 5/35 | **18/67** | 0／0 |
| 系列の直接ラベル | 2/32 | 4/35 | **6/67** | 0／0 |
| 位置軸の対数スケール | 5/29 | 1/34 | **6/63** | **3／1** |
| インセット | 1/32 | 2/35 | **3/67** | 0／0 |
| 同一パネルの二重位置軸 | 1/32 | 1/35 | **2/67** | 0／0 |

共有キーは一つのキーが複数パネルに効くもの。図全体でなく行・列などの部分共有も含み、Jimenez Fig. 3 は系列凡例とカラーバーの両方を共有するので、内訳の合計22から重複を引くと21図になる。反復は少なくとも二つのパネル間で同じキーが出ることを指す。**Deng Fig. 2** は配色の役割が共通でも項目が異なるので数えず、**Wang Fig. 2** は右のキーが別物でも左・中央の同一キーを一度数えた。点名・数値・パネル見出しは直接系列ラベルから除き、隣接する拡大図や分割軸はインセット／二重軸と区別した（[Jimenez Fig. 3、PDF p. 6](https://raw.githubusercontent.com/mlresearch/v258/main/assets/jimenez25a/jimenez25a.pdf#page=6)、[Deng Fig. 2、PDF p. 6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6)、[Wang Fig. 2、PDF p. 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=5)）。

不確かさの主集計は、推定値・予測値等に付く明示的な CI、SE、SD、予測帯・信頼領域など。箱ひげや分布の記述的な広がりも含めた ICML A の小計をそのまま足さず、**Deng Figs. 5–6 と Gupta Fig. 2** を主集計から外した。同じ広義ルールを全体に適用する場合は **Luu Fig. 4** も加え、**AISTATS 14/32、ICML 8/35、計22/67**。Deng Fig. 5 のランク目盛と本文の不一致は設定値の対応が不明という意味で、箱ひげの有無を不明にはしない（[ICML Aの定義差と注記](../research_notes/ML%20論文%20図版調査/icml-a.md)、[Luu Fig. 4、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v258/main/assets/luu25a/luu25a.pdf#page=8)）。

対数軸の判定不能は **Roques Fig. 1、Jimenez Figs. 3–4、Lin Fig. 2** の4図。Lin Fig. 2 は読める線形区間だけで図全体を陰性にしない。Tokmak Fig. 7 の定性的なカラーバーの変換は不明だが、位置軸の分母からは引かない。元の値を対数間隔に置く **Roques Fig. 3** は陽性、既に対数を取った値を線形軸に置く **Roy Fig. 1 右** と **Luu Figs. 4–5** は陰性。Chen Fig. 4 の log loss も同様に指標名だけでは陽性にならない（[不明箇所の台帳](../research/58-figure-survey/README.md)、[Lin Fig. 2、PDF p. 3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/lin25a/lin25a.pdf#page=3)、[Roques Fig. 3、PDF p. 7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roques25a/roques25a.pdf#page=7)、[Roy Fig. 1、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v258/main/assets/roy25b/roy25b.pdf#page=8)）。

## 次の2レシピは、凡例の適用範囲と区間の意味を明示する

**レシピ1：複数パネルの凡例スコープ。** 既存の `infer --facet` は同型ビューで共有凡例を作れ、`template multipanel` は既存 spec を連結できる。追加するのは、パネル別の位置軸ドメインを保ったまま、系列ID・凡例順・色／形／線種のドメインと対応を固定し、キーの範囲を「全体／行・列などのグループ／パネル別」に指定する実例。まず同じ5系列を3パネルで比べる **Bisht Fig. 2** の反復版と共有版を並べ、同ページの Fig. 4 を異なる y ドメインの例にする。次に **Micheli Fig. 2** の空きセルに一つ置く版を示す。数値カラーバーの共有は同じ変数・単位・ドメイン／変換の場合に限る別パターンとして扱う（[既存の multipanel 例](../examples/multipanel-paper-figure/README.md)、[Bisht Figs. 2・4、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8)、[Micheli Fig. 2、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v258/main/assets/micheli25a/micheli25a.pdf#page=8)）。

**レシピ2：区間の意味を明示した曲線。** 既存の `infer --error-band` と対称の帯の例に、事前集計済み `panel, series, x, estimate, low, high` を受けるレシピを追加する。`low ≤ estimate ≤ high`、同じ系列の線と帯／縦区間の色対応、欠測箇所をまたいで帯を結ばないことを確認し、キャプションに CI の水準、SE・SD・予測区間の別と反復数（判明時）を明記する。**Chen Figs. 3–4** を縦区間とリボンの対照に、**Kenyon-Dean Fig. 5** を順序カテゴリ（末尾 `max`）と誤差棒の例にする。上下限を再集計して別種の区間に置き換えない（[既存の training-curve 例](../examples/training-curve/README.md)、[Chen Figs. 3–4、PDF p. 9](https://raw.githubusercontent.com/mlresearch/v258/main/assets/chen25c/chen25c.pdf#page=9)、[Kenyon-Dean Fig. 5、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=8)）。

## 次の2診断は、まとめられるキーと誤読しやすい軸を検出する

**診断1：同一凡例の重複候補。** `lint --domain ml` の提案型警告として、合成 spec の兄弟パネルで、表示する凡例の系列の意味、項目・順序、色／形／線種への割当て、スケール設定が確認でき、同一のときだけまとめる候補を示す。意図的な反復を許し、自動修正はしない。**Bisht Fig. 2** で警告、**Wang Fig. 2** では左・中央だけに警告、**Deng Fig. 2** と既に共有済みの図では警告なしを受入条件とする。軸ドメインが異なるだけでは共有を妨げない（[現行 lint 実装](../packages/cli/src/core/lint-rules.ts)、[Bisht Fig. 2、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/bisht25a/bisht25a.pdf#page=8)、[Wang Fig. 2、PDF p. 5](https://raw.githubusercontent.com/mlresearch/v267/main/assets/wang25ak/wang25ak.pdf#page=5)、[Deng Fig. 2、PDF p. 6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6)）。

**診断2：二重軸の系列・単位対応。** 最初は Vega-Lite の `layer` 内で `resolve.scale.y: independent` を指定し、同一パネルに二つの定量 y 軸を実際に表示する場合を対象にする。軸タイトル・指標／単位（または無次元の明示）と、各系列がどちらの軸に属するかを確認し、対応が読めなければ左右の明示、色だけに頼らない系列の区別、またはパネル分離を提案する。**Gupta Fig. 3 左**と **Fu Fig. 6** が陽性の構造例で、**Lin Fig. 5** の左右に軸が付いた別パネルと **Zhong Fig. 4** の独立したインセットは陰性。二重軸は **2/67** と少ないが、系列を別単位の軸で読むと解釈が変わり、構造で対象を絞れる。対数軸は **6/63** と多いものの、現行の `ml-log-scale-candidate` が定量 x 軸の候補を既に扱うため、新規枠より回帰例を優先する。区間の欠落は集約済みの入力だけでは反復の有無を断定しにくく、まずレシピで意味を明示する（[Gupta Fig. 3、PDF p. 9](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=9)、[Fu Fig. 6、PDF p. 7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/fu25a/fu25a.pdf#page=7)、[Lin Fig. 5、PDF p. 7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/lin25a/lin25a.pdf#page=7)、[Zhong Fig. 4、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=8)、[現行の ML lint 一覧](../skills/jiku/references/paper-style-guide.md)）。

## Dogfood は表で照合できる一図から始め、合成データで機能を広げる

**第1候補（公開表で照合）：Narayan Fig. 3（PDF p. 4）。** Tables 5–6（PDF p. 22）が Llama-3.2-3B の両系列、文脈チャンク数5点とサブタスク数4点の精度を全点分与える。表の掲載精度で再作図し、左右の x ドメインを独立に設定する。左の 64→128 の間隔は 32→64 の2倍、という検査でカテゴリ等間隔や誤った対数軸を防ぐ。**第2候補（機能統合）：Micheli Fig. 2（PDF p. 8）の合成版。** 7パネルと空きセルの共有キー、異なる y 範囲、重なる SE 帯を一度に検証する。追加の診断フィクスチャは Bisht Fig. 2／Wang Fig. 2／Deng Fig. 2 の凡例三例、Gupta Fig. 3 左の二重軸を合成値で作り、帯と複雑なパネル配置の負荷試験には **Lin Fig. 4（PDF p. 5）** の3×4を使う。合成版には図・READMEに合成データであることを明記する（[Narayan Fig. 3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=4)、[Tables 5–6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=22)、[Micheli Fig. 2](https://raw.githubusercontent.com/mlresearch/v258/main/assets/micheli25a/micheli25a.pdf#page=8)、[Lin Fig. 4](https://raw.githubusercontent.com/mlresearch/v267/main/assets/lin25a/lin25a.pdf#page=5)）。

**根拠の違いは図ごとに残す。** 完全な経験的プロットを正確な公開値ファイルと再利用ライセンスの組で確認できたものは **AISTATS 0/32、ICML 0/35、計0/67**。公開表で図の全データ系列が掲載精度までそろうと確認したのは **0/32、1/35、計1/67**（上記 Narayan Fig. 3）。これらは確認件数であり、未確認分の非公開を意味しない。部分一致では、**Narayan Fig. 2** の Table 1 は一部の点に合うが、Llama-3B Minions は図で約 $0.046、表では $0.052。**Kenyon-Dean Fig. 5** の Table 3 は `max` のみ、**Zhong Fig. 2** の Table 2 は棒のみで学習曲線・帯を含まない。**Yang Fig. 4** は Table 1 から2系列のみだが、図中の印字値からなら5系列を表示精度で転記できる。元データの精度・ライセンスや全表復元とは別扱いにする（[Narayan Fig. 2、PDF p. 3](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=3)、[Table 1、PDF p. 7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/narayan25a/narayan25a.pdf#page=7)、[Kenyon-Dean Fig. 5／Table 3、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/kenyon-dean25a/kenyon-dean25a.pdf#page=8)、[Zhong Fig. 2／Table 2、PDF p. 7](https://raw.githubusercontent.com/mlresearch/v267/main/assets/zhong25f/zhong25f.pdf#page=7)、[Yang Fig. 4、PDF p. 8](https://raw.githubusercontent.com/mlresearch/v267/main/assets/yang25o/yang25o.pdf#page=8)）。

**理論・生成コードからの再構成は別枠。** **Erginbas Fig. 2（PDF p. 6）** は図専用のコードに関数・グリッド・インセットの指定があるため数値的に生成可能と判断できるが、未実行で再利用ライセンスも未確認。**Gupta Fig. 1** は報酬関数族、**Deng Fig. 4** は丸めた平均・標準偏差による解析的な形状近似で、元の作図点の照合ではない。**Micheli Fig. 1** は目的関数のパネルを式から再生成できるが、実験の regret と SE は未確認。Tokmak の MIT リポジトリの埋め込み数表や Roy の notebook／配列は部分的な手掛かりで、完全な図との対応・必要ファイル・利用条件はそろっていない。入力データや実験コードしか確認できない場合は、未照合の成果物を正確値扱いせず、確認した範囲で不足が分かれば dogfood 用の合成代替を使い、調査が届いていない箇所は `unverified` と残す（[Erginbas の図専用コード](https://github.com/basics-lab/assortment_selection_pricing/blob/master/plots/utility_ub_plot.py)、[Gupta Fig. 1、PDF p. 2](https://raw.githubusercontent.com/mlresearch/v267/main/assets/gupta25d/gupta25d.pdf#page=2)、[Deng Fig. 4、PDF p. 6](https://raw.githubusercontent.com/mlresearch/v267/main/assets/deng25a/deng25a.pdf#page=6)、[Micheli Fig. 1、PDF p. 7](https://raw.githubusercontent.com/mlresearch/v258/main/assets/micheli25a/micheli25a.pdf#page=7)、[Tokmak・Roy の成果物照合](../research_notes/ML%20論文%20図版調査/aistats-a.md#which-figures-are-suitable-for-dogfooding-and-what-data-can-be-used)）。

## 結論

回帰テストは、公開表で**座標を照合するケース**と、合成値で**図の読み方を検証するケース**に分けると、データの来歴と描画の正しさを独立に判定できる。後者は元図とのピクセル一致よりも、最終掲載幅でのキーの適用範囲、区間の意味、軸と系列の対応を合格条件にする。同じフィクスチャをレシピと lint で共用すれば、警告に対して実行可能な修正例も示せる。
