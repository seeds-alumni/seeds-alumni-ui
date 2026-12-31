# アイコン

共通 UI のカタログの一部（§3.12）。ほかの章と早見表は [カタログの目次](../catalog.md) にある。

## 3.12 アイコン

アイコンは **Lucide**（https://lucide.dev/ ）にそろえる。線で描いた 24px の枠のアイコンで、色は文字の色（`currentColor`）に従うので、§3.2・§3.11 の CSS とそのまま合う。

**取り込み方：依存に入れず、使う SVG だけを各アプリに複製する**

- 共通 UI（このリポジトリ）はアイコンを配布しない。アプリも `lucide-react` などのパッケージを依存に入れない（依存を小さく保つ。§1）
- SVG はバージョンを固定した `lucide-static` から取る（例：`https://unpkg.com/lucide-static@1.61.0/icons/users.svg`。サイトの一覧で名前を探す）。どのバージョンから複製したかを、アイコンのファイルの先頭に書く
- アプリの中では1か所にまとめる。React は1つのファイル（例：`web/src/design/icons.tsx`）に、名前を付けて並べる（見本は `demo/icons.tsx`）。素の HTML はマークアップの中に `<svg>` を直接書く（見本は `demo/console.html`）
- **ほかのアイコンのセットと混ぜない**。Lucide に合うものがないときは、似た意味の Lucide のアイコンで代える。どうしても要るときだけ、同じ線の太さ・角の丸めで描き、そのファイルに「独自に描いたもの」と書く

**複製するときに変更するもの・変更しないもの**

| | 中身 |
|---|---|
| 変更しない | 形（`path`・`circle`・`rect` などの中身）、`viewBox="0 0 24 24"`、`fill="none"`、`stroke="currentColor"`、`stroke-width="2"`、`stroke-linecap="round"`、`stroke-linejoin="round"` |
| 除外する | `width`・`height`（大きさは CSS の `--icon-size` / `--icon-size-sm` が決める）、`class="lucide …"`、先頭の `<!-- @license … -->`（ライセンスはファイルの先頭とライセンスの文書に書く） |
| 追加する | `aria-hidden="true"`・`focusable="false"`（飾りとして扱い、意味は文字か `aria-label` で伝える） |

React（JSX）では属性を `strokeWidth={2}` のように書き換える。色を付けたいときも SVG に色を書かず、置いた場所の文字の色（CSS）で決める。

**ライセンス**：Lucide は ISC（© Lucide Icons and Contributors）。一部（`download`・`plus`・`search`・`x`・`chevron-down` など）は Feather 由来で MIT（© Cole Bemis）。どちらも MIT のこのリポジトリ・各アプリと両立する。複製したリポジトリには次の2つを置く。

1. Lucide の `LICENSE` の全文（ISC と、Feather 由来のアイコンの MIT の両方）を `LICENSE-lucide.txt` などとして置く（見本は `demo/LICENSE-lucide.txt`）
2. アイコンのファイルの先頭に、出どころ（Lucide・`lucide-static` のバージョン）・ライセンス・1 の文書の場所を書く

**使い分け**（同じ意味には同じアイコン。アプリをまたいでそろえる）

| 意味 | Lucide の名前 |
|---|---|
| ダッシュボード | `layout-grid` |
| 会員・人の一覧 | `users` |
| 申請・審査待ち | `inbox` |
| 役職・タグ | `tag` |
| お知らせ（会員に向けて発信するもの） | `megaphone` |
| メール | `mail` |
| ログイン方法・鍵 | `key-round` |
| 記録・文書 | `file-text` |
| 設定 | `sliders-horizontal` |
| ヘルプ | `circle-help` |
| 通知（運営へ届くもの） | `bell` |
| ダウンロード | `download` |
| 追加・作成・招待 | `plus` |
| 取り込む・アップロード | `upload` |
| 名簿 | `book-user` |
| 会員証（QR）の読み取り・受付 | `scan-line`（受付の画面）／`scan-qr-code`（QR を読む操作のボタン） |
| 連携アプリ | `plug` |
| Discord（SEEDS-CIRCLE）などのチャット | `messages-square`（Lucide にブランドのアイコンはない） |
| イベント | `calendar-days` |
| 編集 | `pencil` |
| 質問・アンケート | `list-checks` |
| 集計 | `chart-column` |
| 履歴 | `history` |
| 印刷 | `printer` |
| 複製 | `copy` |

ここにない意味のアイコンを新しく使ったら、この表に追加する。

- アイコンだけで意味を伝えない（左のメニュー・ボタンには文字を添える。`.icon-button` は `aria-label`）
- 1つのボタンにアイコンは1つまで、文字の左に置く。主要な操作のボタン以外には付けすぎない
- 検索欄の虫めがね（`--icon-search`）と選択欄の矢印（`--icon-select`）だけは共通 UI の CSS が持つ（マークアップにアイコンを書かずに済むように。Lucide から複製したものではなく、独自に描いたもの）
- ライト・ダークの切り替え（`.theme-toggle`）・ハンバーガーメニュー（`.nav-toggle`）・公開サイトの丸い矢印（`.arrow-dot`）など、共通 UI が CSS や `theme.js` で描くものはそのまま使い、Lucide に置き換えない
