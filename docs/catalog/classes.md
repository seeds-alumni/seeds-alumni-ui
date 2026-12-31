# クラス（部品カタログ）

共通 UI のカタログの一部（§3.0〜§3.9）。ほかの章と早見表は [カタログの目次](../catalog.md) にある。

## 3. クラス（部品カタログ）

クラスのない要素（`h1`〜`h3`、`section`、`dl`、`fieldset`、`input`、`table` など）は `base.css` で整えているので、そのまま使う。`dl` は、アプリの見た目では狭い画面（640px 以下）で項目名を値の上に置く。

`section` は**カード**（1つの目的のまとまり。囲まずに、上の罫線と余白で区切る。値は `--card-*`）になる。

- React では `<Card>` が `section` を出力する
- `section` 以外の要素（`article`・`div`）をカードにするときは `.card` を付ける
- カードにしない区切りには `section` を使わず `div` にする（`section` からカードの見た目をなくすのは v3 の候補。`docs/deploy.md` §3）

### 3.0 アプリの枠（ヘッダー）

React では `<AppShell>`（ヘッダー＋本文＋ダイアログ）か `<AppHeader>` を使い、クラスを直接は書かない（§4）。素の HTML では `docs/usage.md` のマークアップをそのまま使う。

| クラス | 使う場面 |
|---|---|
| `.app-header` / `.app-header.wide` | 上部に固定するヘッダー（深緑の地）。`wide` は公開サイトで本文の幅（1200px）にそろえるときに付ける |
| `.app-header-inner` | ヘッダーの中身。**会員向けと管理コンソールで同じ**：画面いっぱいの幅で、左から `.app-switcher`・`.brand`・`.tag.brand`（「マイポータル」など画面の名前）・`.env-badge`、右端に `.header-actions`。公開サイトだけ本文の幅にそろえる |
| `.brand` / `.brand-mark` / `.brand-name` | 左上のロゴとサイト名（例：「SEEDS-ID マイポータル」。「SEEDS同窓会」の間に空白を入れない）。押すとトップへ。ロゴは深緑の四角に S。`<img class="brand-mark">` にすると、各アプリのロゴの画像を高さ 32px・白い地で表示する（幅は縦横比に任せる）。狭い画面ではサイト名を2行に折り返す |
| `.header-actions` | 右側の操作（ログイン中の人と表示の切り替え。ほかの画面への入口・ログアウトはログイン中の人のメニューに入れる） |
| `.account` / `.account-who` | ログイン中の人（`details.dropdown.account > summary.person`。React は `<AccountMenu>`）。**すべてのサービスで同じ形**にする（表の下） |
| `.header-user` | 使わない（`.account` にする）。既存の表示を崩さないために残す。狭い画面では隠れる |
| `.theme-toggle` | ライト・ダークの切り替えボタン（React は `<ThemeToggle>`。素の HTML は `<button class="theme-toggle"></button>` を置いて `js/theme.js` を読み込む） |
| `.app-footer` / `.app-footer.wide` | ページの下のフッター（公開サイト。白い地、上に区切り線）。`body` の直下に置くと、短いページでも画面の下端に寄る。幅はヘッダーとそろえる（`wide`） |
| `.app-footer-inner` | フッターの中身（左に団体名・所在地、右にメニューの `ul`。狭い画面では折り返す） |
| `.app-footer-name` / `.app-footer-copy` | 団体名（太字）／一番下の著作権の行（中央、小さい補足の文字） |

`.account` の形：

- アイコンの右の上の段に「氏名（会員番号）」。会員番号は5桁の数字だけ。審査中で番号のない人は氏名だけ
- 下の段にロール名（「管理者」「審査担当・閲覧者」「イベント管理者」「担当」「会員」など）。複数は「・」でつなぐ
- 押すとメニュー（`.dropdown-menu.end`）が開く。中身はマイポータル・管理画面への入口・ログアウト
- 640px 以下ではアイコンだけにし、氏名とロール名はメニューの一番上の `.account-who` に表示する

```tsx
<AppShell title="SEEDS-ID マイポータル" href="/" envLabel={envLabel}
  actions={
    <AccountMenu name="山田 太郎" memberNumber={15001} role="会員">
      <a href="/admin">会員管理システム</a>
      <hr />
      <button type="button" onClick={logout}>ログアウト</button>
    </AccountMenu>
  }>
  …
</AppShell>
```

### 3.1 レイアウト

| クラス | 使う場面 |
|---|---|
| `main` / `main.wide` | ページの本文の枠。会員向けは `main`（1040px）、管理画面は `main.wide`（1200px）。会員向けの画面のフォーム（`.form`。`.aligned` を除く）は 640px までにとどめる。PC で2列にしたいカードは `.grid2` で包む（狭い画面では1列） |
| `main.narrow` | 1つのことだけをするページ（ログイン・本登録の申請）。640px（`<AppShell narrow>`）。ヘッダーの幅は変更しない |
| `main.full` | 幅も余白も決めない本文の枠（ホームページなど、帯ごとに幅を変更するサイト）。幅は中の `.container` で決める |
| `.container` / `.container.wide` / `.container.reading` | 中身の幅を決めて中央に置く（左右に `--space-lg`）。既定は 640px、`wide` は 1200px、`reading` は長い文章の幅（`--layout-reading`＋左右の余白）。`main.full` の中や `.page-head` の中で使う |
| `.card` | `section` と同じカードの見た目を、`article` や `div` に付ける（`.card.prose` で文章のカード） |
| `.page-head` | ページの上の帯（白い地。パンくず・題名・記事の日付）。中に `.container` を置き、本文と幅をそろえる |
| `.page-meta` | 題名の下の行（記事の日付・分類の `.badge`）。補足の色の小さい文字 |
| `.page-title` | カードの外に置くページの見出し（h1 と同じ大きさ。h1 はヘッダーの名前と重ならないよう、必要なときだけ） |
| `.back-link` | 一覧へ戻るリンク（先頭に ←）。詳細の画面の一番上（`<DetailLayout back>`） |
| `.stack` | ボタンや `.choice` を縦に並べる（ログイン方法の選択など） |
| `.row` | 横に並べて折り返す（ボタンの組、入力欄＋ボタン）。`.row.between` は両端に寄せる（見出し＋操作） |
| `.grid2` | 2列（狭い画面では1列）。審査画面の「申請」と「名簿」の比較など |
| `.box` | カードの中の白い箱。フォームの中の小さなまとまり（追加フォーム、確認コードの入力） |
| `.warnbox` | `.box` と組み合わせて注意を促す（`.box.warnbox`、注意の色の枠と淡い黄色の地）。中の `ul` は箇条書き。カードの外・フォームの上の知らせは `.message-box`（§3.6） |
| `.headline` | 管理画面の画面の見出し（カードの外、地の上）。パンくず（`.breadcrumb`）→ 左に題名と説明、右に画面全体の操作。React は `<PageHeader>` |
| `.headline-main` / `.headline-title` / `.headline-desc` / `.headline-actions` | 題名と説明のまとまり／題名（h1。右に `.count`）／1行の説明（補足の色）／右の操作（主要な操作 `.button.primary.inline` は1つ、いちばん右） |
| `.toolbar` / `.toolbar-group` | 一覧の上の帯（地の上）。左に表示の切り替え（`.segmented`）、右に `form.toolbar-group[role=search]`（絞り込みの `.dropdown` と `.search-field`）。入らなければまとまりごと次の行へ。React は `<CollectionLayout>` |

```tsx
<div className="row between">
  <h2>申請の詳細</h2>
  <a href="#/applications">一覧へ</a>
</div>
```

### 3.2 ボタン・リンク

`.button` は単独で**幅いっぱいのブロック**になる（スマートフォンで押しやすい）。管理画面や横並びでは `inline` などを付ける。高さは入力欄と同じ 40px、文字は太字。マウスを載せると淡い緑の地に、枠と文字が濃い緑になる。

| クラス | 使う場面 |
|---|---|
| `.button` | 幅いっぱいの標準ボタン（`a` でも `button` でも） |
| `.button.primary` | 画面の主要な操作（送信・承認・保存）。1つの画面・フォームに1つまで |
| `.button.danger` | 取り消せない・失う操作（却下・停止・削除）。押す前に確認を入れる |
| `.button.secondary` | 補助的な操作（変更画面を開く・キャンセル）。横幅は中身に合わせる |
| `.button.inline` | 幅を中身に合わせる（`primary` / `danger` と組み合わせる） |
| `.button.small-btn` | 表の中・行の中の小さな操作（削除・前へ・次へ） |
| `.link` | 見た目をリンクにした `button`（ログアウト、画面内の切り替えなど） |
| `.button.ghost` | 枠のないボタン（一覧の上の絞り込み「期 ▾」、ヘッダーの中の操作）。`.applied` は条件を選択している状態（淡いブランド色の地と緑の文字。中に選択した数の `.count`） |
| `.has-caret` | 押すとメニューが開くボタンの右の山形（`details[open]` の中では上向き）。`<summary class="button ghost has-caret">` |
| `.button svg` | ボタンの文字の左のアイコン（20px、小さいボタンは 16px）。アイコンは飾りなので `aria-hidden="true"`、意味は文字で伝える。アイコンの出どころと複製のしかたは §3.12 |
| `.icon-button` | アイコンだけの丸いボタン（ヘルプ・お知らせ）。**必ず `aria-label`**（「ヘルプ」）。`.has-dot` は右上に未読の赤い点（`aria-label` にも「（未読あり）」と書く）。ライト・ダークの切り替え（`.theme-toggle`）と同じ大きさ |
| `.kbd` | キーの案内。`.search-field` の右端に置ける。Mac・iPhone・iPad は「⌘K」、それ以外は「Ctrl K」と、**OS に合わせて表示する**（1.14.0 以降。表の下） |
| `.choice` | 選択肢の大きなカード（黒い文字と枠。高さは標準のボタンと同じ。マウスを載せると淡い緑の地になる。中に `.muted` の説明を付けると、罫線で区切ったリンクの行になる）。行き先を選択させるリンク（ログイン方法、旧ログインでの引き継ぎ）。`.stack` の中に縦に並べる。ログインの入口は `.choice` を並べず `<LoginPanel>`（§4.1） |
| `.login-panel` / `.login-or` | ログインの入口（`<LoginPanel>` の `section`）と、Google などのボタンとメールアドレスの間の「または」。**`main` に単独で置く**と、ページ全体が深緑（本番以外は淡い黄色）になり、中央に白い紙を1枚置いた画面になる |

キーの案内の書き方（「⌘K」に固定して書かない）：

- React：`<ShortcutKey k="K" />`。文字だけ必要なときは `shortcutLabel("K")`
- 素の HTML：`<kbd class="kbd" data-shortcut="K">Ctrl K</kbd>`。`js/console.js` が OS に合わせて書き換える

```tsx
<div className="stack">
  <a className="choice" href="/auth/migrate?method=google">以前の Google のログインで引き継ぐ</a>
  <a className="choice" href="/auth/migrate?method=email">以前のメールアドレスのログインで引き継ぐ</a>
</div>
```

```tsx
<div className="row">
  <button className="button primary inline" onClick={approve}>承認</button>
  <button className="button danger inline" onClick={reject}>却下</button>
</div>
```

### 3.3 フォーム

| クラス・要素 | 使う場面 |
|---|---|
| `.form` | フォーム全体（項目を縦に並べる）。中の `label` は「ラベル文字＋入力欄」の縦並び |
| `.form-field` | フォームの1項目（ラベル→入力欄→補足）。React は `<Field>`。`label` にできない項目（入力欄が複数ある、検索の候補を表示するなど）は `div.form-field` にする |
| `label.check` / `label.radio` | チェックボックス・ラジオボタンと文の横並び（`input` を `label` の中に入れる） |
| `fieldset` + `legend` | 選択肢のまとまり（ラジオボタンの組など） |
| `.filters` | 一覧の上の検索・絞り込み（1行に並べ、高さと縦の位置をそろえる。最初の入力欄が広い。中の `label.check` は1行で中央にそろう） |
| `.form.aligned` | 横並びのフォーム：項目名を左の列（`--label-width`）、入力欄・補足・誤りを右の列（640px 以下は縦）。管理画面の設定など、項目が多く何度も使うフォーム。会員向けの申請など一度きりのフォームは縦（`.form`）のまま |
| `.form-actions` / `.form-actions.sticky` | 送信ボタンの行（上に区切り線。主要な操作を左に、続けて「キャンセル」「元に戻す」）。`.sticky` は長いフォームで画面の下に貼りつける（カードの中で使う） |
| `[aria-invalid="true"]` | 誤りのある入力欄（枠が赤）。誤りの文は欄の直後の `.error.small`（`<Field error>`） |
| `.search-field` | 虫めがねつきの検索欄（`span.search-field > input[type=search]`）。入力欄に `aria-label`（「会員を検索」）。一覧の上は `.toolbar` の中、全体の検索は `.console-search` の中 |
| `.dropdown` / `.dropdown-menu` / `.dropdown-label` | 押すと開くメニュー（`details.dropdown > summary + div.dropdown-menu`）。`.dropdown-label` は小さい見出し、`.dropdown-menu.end` は右端にそろえる形（ヘッダーの右など）。開いたメニューが画面の左右からはみ出すときは、自動で内側にずらし、画面より長い選択肢は折り返す（2.3.1 以降）。詳細は表の下 |
| `.filter-tags` / `.filter-tag` | 適用中の絞り込みの条件（`.toolbar` の下）。1つの条件ごとに `button.filter-tag`（「期：1期 ×」。押すとその条件を解除。`aria-label` は「期：1期 の条件を解除」）、最後に「すべて解除」（`.link`）。条件がないときは表示しない |
| `.file-button` | ファイルを選択するボタン（`label.button.secondary.file-button` の中に `.visually-hidden` の `input type=file`。キーボードで選択したときは枠を表示し、`input` が `disabled` なら薄くする） |
| `.file-drop-wrap` / `.file-drop` / `.file-drop-icon` / `.file-drop-body` / `.file-drop-title` / `.file-drop-actions` / `.file-drop-hint` / `.file-drop-error` | ファイルのドロップ領域（React は `<FileDrop>`。§4・§8.7）。点線の枠・コラムの地・丸いアイコン・「〇〇をここにドラッグ＆ドロップ」と「または」「ファイルを選択」。`.compact` はフォームの中の低い形。指で操作する端末では点線とアイコンを表示しない。状態のクラスは表の下 |
| `.suggest` | 入力欄の下に表示する候補リスト（`ul.suggest` の中の `li > button`。マウスを載せた候補は淡い地。学校の検索など） |

`.dropdown` の決めごと：

- 中に置くもの：`a`・`button`・`label.check`（絞り込みの選択肢）・`hr`・`.dropdown-label`。`button.danger` は赤い文字になる
- 外を押す・Esc・項目を押すと閉じる。React は `<AppShell>`・`<ConsoleShell>`、素の HTML は `js/console.js` が処理する
- 表の中には置かない（表の枠で切れる）

`.file-drop` の状態：

| クラス | 状態 | 見た目 |
|---|---|---|
| `.is-over` | 受け付けるファイルを重ねている | ブランド色の枠と淡い地 |
| `.is-invalid` | 種類が合わない・いまは受け付けない | 注意の色 |
| `.is-selected` | 1つ選択した後 | 実線の枠と淡い緑 |
| `.is-disabled` | 使用できない | |

フォームの書き方：

- 入力の誤りは、その項目の直後に `<span className="error small">…</span>` で表示する
- 補足は `<span className="muted small">…</span>`
- 任意の項目はラベルに「（任意）」と書く（必須は書かず、`required` を付ける）

```tsx
<form className="form" onSubmit={submit}>
  <label>
    氏名
    <input value={name} onChange={(e) => setName(e.target.value)} required />
    <span className="muted small">補足の説明</span>
  </label>
  <label className="check">
    <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
    会則とプライバシーポリシーに同意します
  </label>
  <button className="button primary">申請</button>
</form>
```

### 3.4 ナビゲーション

| クラス | 使う場面 |
|---|---|
| `.tabs` | 画面の切り替え（`nav.tabs` の中に `a`、選択中は `a.active`。狭い画面では横にスクロール）。選択中は濃い文字と緑の太い下線。ヘッダーの帯には入れず、白い地の独立した段にする。**`main` の最初に置く**と、下の線が画面の左右いっぱいに伸びる |
| `.segmented` | 同じ一覧の表示の切り替え（「すべて 63・利用中 56・停止中 3」）。選択しているものは濃い文字と緑の下線。URL が変わるなら `nav.segmented > a[aria-current="page"]`、画面の中で切り替えるなら `div.segmented[role=group] > button[aria-pressed]`。**画面そのものの切り替えは `.tabs`** |
| `.pager` | ページ送りの行。React は `<Pager>`（`<ListLayout pager>`）が付けるので直接は書かない |
| `.breadcrumb` | パンくず（`nav.breadcrumb[aria-label="現在地"] > ol > li`。項目の間に ›。いまのページは `<span aria-current="page">`）。`.page-head` の中など |
| `.header-nav` / `.header-nav-item` / `.header-nav-sub` | ヘッダーのサイトのメニュー（`.brand` と `.header-actions` の間の `nav.header-nav > ul > li.header-nav-item`）。広い画面で横に並べ、**980px 以下では隠れてハンバーガーメニューに切り替わる**（表の下）。React は `<AppHeader nav>` |
| `.header-nav-item.active` / `.header-nav-item.has-children` | いまいるセクション（緑の文字と下線）／下にページがある項目（▾。マウスを載せるかフォーカスすると `ul.header-nav-sub` が出る） |
| `.nav-toggle` / `.nav-toggle-bars` | ハンバーガーメニューのボタン（ヘッダーの右端。3本線、開いているあいだは ×）。ページがいくつもあるサイト（ホームページなど）の狭い画面で使う。表示する画面の幅は使う側の CSS で決める |
| `.nav-screen` / `.nav-screen-inner` | ボタンで開くメニューの画面（ヘッダーの下に画面いっぱいに重ねる）。`.app-header` の**外の直後**に置き、`hidden` で隠しておく |
| `.nav-screen-list` / `.nav-screen-row` / `.nav-screen-expand` | メニューの一覧（項目ごとに区切り線）。下にページがある項目は `.nav-screen-row` にリンクと `.nav-screen-expand`（＋／−）を並べ、下のページの `ul` を開閉する。いまのページは `aria-current="page"`（緑の文字） |
| `.nav-screen-footer` / `.nav-screen-theme` | メニューの下の操作（表示の切り替えの行・ログインのボタンなど） |
| `.nav-open` | 開いているあいだ `html` に付く（後ろのページをスクロールさせない）。`js/nav.js` が付けるので書かない |

素の HTML では、ハンバーガーメニューの開閉を `js/nav.js`（CDN の `/v2/nav.js`）が処理する。React では `<AppHeader nav>` が同じものを作成する。

- 押すと `aria-expanded` と `hidden` を切り替える
- Esc・メニューの中のリンク・画面が広くなったときに閉じる
- 開いているあいだは本文とフッターを `inert` にする
- `.header-nav` を置くと、`.nav-toggle` は 981px 以上で、ヘッダーの表示の切り替えは 980px 以下で自動で隠れる。そのため、メニューの中に `.nav-screen-theme` を置く
- マークアップは `docs/usage.md`

### 3.5 表

| クラス | 使う場面 |
|---|---|
| `.table-wrap` | 表は必ずこれで囲む。狭い画面（640px 以下）では、列を中身の幅まで広げ（最大 `--table-cell-max`）、入らない分は横にスクロールする。学校名などが2〜4文字ずつ折り返すのを防ぐため、列の幅をアプリで狭めない |
| `tr.clickable` | 行全体を押して詳細へ進む（`onClick` で `location.hash` を変更する） |
| `tr.mismatch` | 照合で「不一致」・取り込みでエラーの行（赤い背景） |
| `tr.partial` | 照合で「部分一致」・取り込みで警告の行（黄色い背景） |
| `table.compare` | 2つの値を並べて比べる表（1列目が項目名） |
| `.table-card` | 表を入れるカード（管理コンソールの一覧）。表を端から端まで広げ、行の中身を上下の中央にそろえる。中は `.table-card-bar` → `.table-wrap` か `.empty-state` → `.table-card-foot` |
| `.table-card-bar` / `.table-card-bar.bulk` | 表の上の帯（左に件数、右に表示中の範囲への小さい操作）。行を選択しているあいだは `.bulk`（淡いブランド色。「n 件を選択中」・一括操作・「選択を解除」） |
| `.table-card-foot` | 表の下の帯（ページ送り `.pager`） |
| `.check-cell` | 一括操作のチェックボックスの列（`th.check-cell` は「表示中の行をすべて選択」）。チェックボックスには `aria-label`（「山田 太郎を選択」） |
| `button.sort` | 並べ替えられる列の見出し（`th[aria-sort="none|ascending|descending"] > button.sort`）。並べ替えている列は緑の矢印、ほかは淡い矢印。押すたびに昇順 ↔ 降順 |
| `.num` | 数値の列（金額・件数）を右にそろえる（`th.num`・`td.num`）。会員番号などの番号は左のまま |
| `.actions-cell` | 行の操作の列（右端、折り返さない）。操作は `.button.small-btn` を1〜2個まで。同じ操作は詳細の画面でもできるようにする |
| `tr.selected` | 選択している行（淡いブランド色の地） |

### 3.6 状態の表示

| クラス | 使う場面 |
|---|---|
| `.badge` | 状態の小さなラベル（角丸 2px、状態の色の枠と文字、淡い地）。React では `<Badge kind="…">` |
| `.badge.ok` | 完了・一致・利用中（緑） |
| `.badge.warn` | 要確認・審査中・仮の状態（黄） |
| `.badge.ng` | エラー・不一致・却下・停止（赤） |
| `.badge.none` | 該当なし・未登録・取り下げ（灰色の枠） |
| `td .badge` | 表の中では枠と地が消え、`.status-dot` と同じ「点と文字」になる（指定は不要） |
| `.tiles` / `.tile` / `.tile-value` | ダッシュボードの数値の一覧。項目名を左、数値を右の桁にそろえて縦に並べる（カードを横に並べない）。対応が必要な順に並べる。`a.tile` に `href` を付けると、項目名が一覧へのリンクになる |
| `.tile-title` | 数値ではなく題名＋説明のリンクのカード（入口のページの「団体概要」「設立経緯」など）。`<a class="tile" href="…"><strong class="tile-title">団体概要</strong><span class="muted small">説明</span></a>` |
| `.env-badge` | 環境バッジ（`<AppHeader envLabel>` がサイト名の右横に置く。本番では表示しない） |
| `html[data-env]` | 本番以外の環境。本番と取り違えないよう、`.app-header`・`.console-header` の帯を淡い黄色にする。React は `<EnvBadge>` が付ける。素の HTML は、環境名を表示するときに `document.documentElement.dataset.env` を設定する |
| `link[data-env-href]` | 本番以外の環境のアイコン（2.3.0 以降）。`<link rel="icon" href="/favicon.ico" data-env-href="/favicon-dev.ico" sizes="any">` と書くと、`<EnvBadge>` が環境名を表示しているあいだ、`data-env-href` の画像に差し替える。`apple-touch-icon` も同じ。画像（ロゴの下にオレンジの帯）はロゴを含むため、各アプリに置く。素の HTML は、アプリのスクリプトで `href` を差し替える |
| `.status-dot` | 状態の点と文字（`<span class="status-dot ok">利用中</span>`）。点の色は `.badge` と同じ意味（`.ok` / `.warn` / `.ng` / `.none`）、文字は本文の色。**行の多い表の状態の列**は、目立ちすぎないようにこちらを使う。詳細の画面の見出しの横など、1つだけ目立たせるときは `.badge` |
| `.tag` / `.tag.brand` | 分類の札（ロール・区分・タグなど、状態ではないもの）。灰色の四角い札。表の中では、行ごとにくり返すので文字だけになる。`.brand` は目立たせたい分類（役職・「管理コンソール」の表示）。**状態は `.tag` にしない**（`.badge` か `.status-dot`） |
| `.count` | 件数（見出しの横・`.segmented`・左のメニューの中）。読み上げのために `<span class="count">63<span class="visually-hidden">件</span></span>` |
| `.avatar` / `.avatar.sm` / `.avatar.lg` | 人の丸いアイコン（32px / 24px / 40px）。写真があれば `img.avatar`、なければ名字の1文字（`aria-hidden="true"`。名前は横に文字で書く）。名字の1文字は、表の中と、名前を表示している広い画面のヘッダーでは省く |
| `.person` / `.person-text` / `.person-name` / `.person-sub` | 人：`.avatar` と、名前（太字）＋補足（メールアドレスなど）。表の氏名の列・ヘッダーのログイン中の人。`a.person` にすると詳細へのリンク（名前は黒、マウスを載せると緑の下線） |
| `.empty-state` / `.empty-state-title` | 空の状態：一覧に1件もない・検索に当てはまるものがないとき、表の代わりに置く（題名・説明・次にできる操作の `.row`）。文言は §8.4 |
| `.add-panel` | 追加の欄の開閉（`<AddPanel>`）。閉じているときはボタン、開いているときは `.form.box` を入れる |
| `.message-box` / `.message-title` | 画面の中に置く知らせ（淡い地と色の枠）。`.info`（説明。既定）・`.ok`（できた）・`.warn`（確認を求める）・`.ng`（できなかった・入力の誤りのまとめ。`role="alert"`）。1行目を太字にするときは `p.message-title` |
| `.toast-region` / `.toast-list` / `.toast` / `.toast-text` / `.toast-close` | 画面の下に一時的に表示する短い知らせ（保存・送信の結果）。React は `toast()`（§8.5）。`.toast.ng` は失敗（赤い地。閉じるまで残る） |

アプリの状態の名前（`approved` など）をそのままバッジの種類にしたいときは、アプリの CSS で `.badge.approved` などに ok / warn / ng と同じ色を指定し、アプリのカタログに載せる（seeds-alumni-idaas の `web/src/design/app.css` が例）。

### 3.7 文書（規約へのリンク・お知らせ）

| クラス | 使う場面 |
|---|---|
| `.doc-links` | 規約・プライバシーポリシーなど文書へのリンクの箇条書き |
| `.notice` | お知らせ・改訂の通知の本文（淡い地。改行をそのまま表示、長い URL も折り返す） |
| `.prose` | 長い文章（Markdown を変換した本文・規約・お知らせ）。中の `h2`〜`h4`・段落・箇条書き・引用・`code`・`pre`・`hr`・画像・表（`.table-wrap`）の余白と見た目を整える。`h2` は下線つき。カードにするときは `.card.prose`、幅は `.container.reading` |

### 3.8 補助クラス（`utilities.css`）

インライン style の代わりに使う。ここに無い調整が必要になったら、補助クラスを追加するより先に、部品として追加できないか検討する。

| クラス | 効果 |
|---|---|
| `.muted` | 補足の文字色 |
| `.error` / `.ok` / `.warn` | エラー・成功・注意の文字色（メッセージ、`<p className="ok">保存しました。</p>`） |
| `.small` | 小さい文字（`.muted.small` で注記） |
| `.pre` | 改行をそのまま表示 |
| `.mt-md` | 上に余白（`--space-md`）。`dl` の直後のボタン行など |
| `.grow` | `.row` の中で残りの幅を使う入力欄（最小 16em） |
| `.w-name` | `.row` の中の短い入力欄（12em。名前・ラベルの入力） |
| `.only-touch` / `.no-touch` | 指で操作する端末（`pointer: coarse`）だけに表示する（「写真を撮影」）／マウスの端末だけに表示する（ドラッグ＆ドロップの案内） |
| `.visually-hidden` | 画面には表示せず読み上げにだけ伝える（件数の「件」、アイコンだけの列の見出し「操作」など） |
| `.nowrap` | 折り返さない。表の会員番号・氏名・期など、狭い画面で1文字ずつ折り返して縦に伸びるのを防ぐ（表は `.table-wrap` で横スクロール） |

### 3.9 ダイアログ

**ブラウザの `confirm()` / `prompt()` / `alert()` は使わない**（見た目がブラウザごとに違い、デザインシステムに合わないため）。確認や1項目の入力は、アプリ内のダイアログで聞く。

React では `confirmDialog()` / `inputDialog()` / `formDialog()` を `await` し、クラスを直接は書かない。`<DialogHost />` は `<AppShell>` が1つ置いている（`<AppShell>` を使わないときは、画面の枠に自分で1つ置く）。

| クラス | 使う場面 |
|---|---|
| `.dialog` | 画面の中央に表示する箱（`<dialog>` を `showModal()`。角丸 `--radius-xl`（8px。公開サイトでは 24px）・`--shadow-popup`、後ろは `--color-backdrop` で暗くする）。Esc・背景のクリック・「キャンセル」で閉じる |
| `.dialog-actions` | 下の右寄せのボタン（左に「キャンセル」＝ `.button.secondary`、右に決定＝ `.button.primary.inline`、取り消せない操作なら `.button.danger.inline`） |

```tsx
import { confirmDialog, formDialog, inputDialog } from '@seeds-alumni/ui';

if (!(await confirmDialog('この会員を停止しますか？', { title: '会員の停止', okLabel: '停止', danger: true }))) return;

const ended = await inputDialog({ title: 'SA 登録の解除', label: '終了日', type: 'date', initial: today() });
if (ended === null) return; // キャンセル
```

```tsx
// 1つのものの複数の値をまとめて変更する（表の行には小さな「編集」ボタン1つだけを置く。docs/writing.md §3）
const v = await formDialog({
  title: 'タグの編集',
  fields: [
    { name: 'name', label: '名前', initial: tag.name },
    { name: 'description', label: '説明', initial: tag.description ?? '', optional: true },
  ],
  okLabel: '保存',
});
if (v === null) return; // キャンセル
await api.patch(`/tags/${tag.id}`, v);
```

- 入力ダイアログは既定で必須（空欄では決定できない）。空欄を許すときは `optional: true`（`formDialog()` は欄ごと）
- 表の1行に「名前を変更」「説明を変更」のような同じものの値を変更するボタンを並べず、「編集」1つにして `formDialog()` で聞く
- 確認の文は「〜しますか？」で終え、決定ボタンには操作の名前（「削除」「承認」）を書く
