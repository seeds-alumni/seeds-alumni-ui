# デザイントークン

共通 UI のカタログの一部（§2）。ほかの章と早見表は [カタログの目次](../catalog.md) にある。

## 2. デザイントークン

すべて `css/tokens.css` に定義する。アプリ固有のトークンは、アプリのトークンのファイルに置く。

色は `light-dark(ライト, ダーク)` で1行に書く。どちらの値が使われるかは `color-scheme` で決まる。

- 既定は OS の設定。`<html data-theme="light|dark">` で固定できる
- 切り替えは、React では `<ThemeToggle>`、素の HTML では `js/theme.js` が行い、`localStorage` の `theme` に保存する
- 保存した表示を描画の前に戻すスクリプトを `<head>` に置く（ちらつき防止。`docs/usage.md`）

### 2.1 色

| トークン | ライト | ダーク | 使う場面 |
|---|---|---|---|
| `--color-bg` | #ffffff | #151816 | ページの地（白い紙） |
| `--color-surface` | #ffffff | #1d201e | 紙の上に重なる面（メニュー・ダイアログ・候補リスト）と、リンクの `.tile` |
| `--color-side` | #eef1ed | #1b1f1c | 管理コンソールの左のメニューの地。いまの画面の札は `--color-bg` |
| `--color-field` | #ffffff | #161817 | 入力欄・標準ボタン・`.choice`・カードの中の箱（`.box`） |
| `--color-column` | #f3f5f2 | #252826 | 文を載せる淡い地（引用・コード・ドロップ領域・`.tag`） |
| `--color-hover` | #ecf4ef | #26302a | 表の行・タブ・タイルにマウスを載せたとき（ブランド色 6%） |
| `--color-header` | #1d5c3f | #1a3c2b | 上部のヘッダー（深緑の表紙）。本番以外では `--color-env-header` になる |
| `--color-header-text` / `--color-header-muted` | #ffffff / #d5e5dc | #ffffff / #c4dccf | ヘッダーの上の文字・アイコン／補足。公開サイト・本番以外では本文と同じ濃い色になる |
| `--color-header-hover` | #163d2b | #28533d | ヘッダーの上のボタンにマウスを載せたとき |
| `--color-backdrop` | 黒 50% | 黒 65% | ダイアログの後ろを暗くする（`.dialog::backdrop`） |
| `--color-band` | #f4f4f4 | #1e211f | 公開サイトの淡い灰色の帯（`.band.soft`・題名の帯・フッター） |
| `--color-ink` / `--color-ink-hover` | #3f4441 / #2b2f2d | #3a403d / #4a514d | 濃い灰色の面（`.quick-links` の大きなリンクボタン、`.arrow-dot.ink`）。上の文字は `--color-on-solid` |
| `--color-bar` | #111111 | #0a0b0a | 公開サイトのフッターのいちばん下の黒い帯（`.app-footer-bar`） |
| `--color-on-solid-muted` | #d5e5dc | #d0e5da | 深緑の色面（`.color-band`）の上の補足の文字と線 |
| `--color-text` | #323232 | #e3e5e3 | 本文 |
| `--color-text-strong` | #1e1e1e | #f5f6f5 | 見出し・ラベル・数値 |
| `--color-text-muted` | #6e6b6b | #a3a7a4 | 補足・表の見出し・`dt`（`.muted`） |
| `--color-divider` | #e9e7e7 | #2f3431 | 区切り線（表の行、ヘッダーの下、タブの下） |
| `--color-border` | #8c8989 | #6b716d | 入力欄の枠（白に対して 3:1 以上） |
| `--color-border-soft` | #b4b9b5 | #545b56 | 標準ボタンの枠・左のメニューの右の線（入力欄の枠より一段淡い。公開サイトは #dcdcdc / #3d433f） |
| `--color-brand` / `--color-brand-hover` | #1d5c3f / #163d2b | #8cc7a8 / #b4dcc6 | リンク・選択中の文字（G07）／マウスを載せたとき（G09） |
| `--color-brand-solid` / `--color-brand-solid-hover` | #1d5c3f / #163d2b | #2f6a4e / #3a7d5d | 主要ボタン（`.button.primary`）の地、ロゴ |
| `--color-brand-current` | #2b7553 | #8cc7a8 | 現在地（選択中のタブの下線）・フォーカスの輪（G05） |
| `--color-brand-tint` | #dcebe2 | #24382c | 標準ボタン・`.choice`・表示切り替えにマウスを載せたときの地（G02） |
| `--color-on-solid` | #ffffff | #ffffff | brand-solid・danger-solid・env の上の文字 |
| `--color-logo-bg` | #ffffff | #ffffff | ロゴの地（`img.brand-mark`）。ロゴは白い地に置く決まりなので、ダークでも白 |
| `--color-success` / `--color-success-line` / `--color-success-soft` | #18794e / #2b7553 / #e3f2e9 | #5fd59a / #3d9b6c / #1d3527 | 完了・一致・承認済み・利用中（文字／枠／地） |
| `--color-warning` / `--color-warning-line` / `--color-warning-soft` | #825a0f / #be8c14 / #fff0d2 | #f2c66d / #a87c1c / #3a2f17 | 要確認・部分一致・審査中・仮番号 |
| `--color-danger` / `--color-danger-line` / `--color-danger-soft` | #a51428 / #dc1e32 / #fad2d7 | #ff8a96 / #e0505e / #45202a | エラー・不一致・却下・停止 |
| `--color-danger-solid` / `--color-danger-solid-hover` | #dc1e32 / #a51428 | #c13a44 / #d14b55 | 取り消せない操作のボタン（`.button.danger`）の地（RE5 → RE7） |
| `--color-neutral-line` | #8c8989 | #6b716d | 既定のバッジ（`.badge.none` など）の枠 |
| `--color-env` | #c2410c | （同じ） | 環境バッジ専用（本番以外であることを示す） |
| `--color-env-header` | #fff4c2 | #3a3214 | 本番以外の環境のヘッダーの地（淡い黄色。`html[data-env]`） |
| `--color-env-header-line` | #e3b93a | #8a6d1c | 同じヘッダーの下の線 |

### 2.2 文字

| トークン | 値 | 使う場面 |
|---|---|---|
| `--font-family` | IBM Plex Sans JP、ヒラギノ角ゴ、BIZ UDPゴシック、游ゴシック、メイリオ | すべて（公開サイトを除く）。`css/fonts.css` が読み込む（太さは 400・500）。`@seeds-alumni/ui/css` と CDN の `seeds.css` に含まれるので、使う側での読み込みは不要。**Google Fonts から読み込まない・別の書体で上書きしない** |
| `--font-size-xs` | 0.75rem | バッジ・表の見出し・環境バッジ |
| `--font-size-sm` | 0.875rem | 補足（`.small`）、表、`dt`、タブ、小さいボタン |
| `--font-size-base` | 1rem | 本文・h3（スマートフォンで読む会員が多いので大きめ） |
| `--font-size-lg` | 1.125rem | カードの見出し（h2）、ヘッダーの名前 |
| `--font-size-xl` | 1.75rem | ページの見出し（h1、`.page-title`）。公開サイトは 1.5rem |
| `--font-size-display` | 1.5rem | ダッシュボードの数値（`.tile-value`）。公開サイトは 2rem |
| `--font-family-site` | Noto Sans JP、ヒラギノ角ゴ、游ゴシック、メイリオ | 公開サイト（`data-look="site"`）の書体。Noto Sans JP は使う側のページで Google Fonts から読み込む（§3.10） |
| `--font-size-2xl` | 1.5〜2rem（画面の幅で伸び縮み） | 公開サイトの下層ページの題名（`.page-head h1`）・色面の見出し |
| `--font-size-3xl` | 1.5〜3rem（同上） | 公開サイトのトップの大見出し |
| `--font-size-en` | 2〜2.75rem（同上） | 公開サイトの欧文の大きい見出し（`.heading-en`） |
| `--font-weight-normal` | 400 | 本文 |
| `--font-weight-medium` | 400 | 表の中のリンク・左のメニュー（公開サイトは 500） |
| `--font-weight-bold` | 500 | 見出し・ラベル・バッジ・ボタン・タブ |
| `--font-weight-heavy` | 500 | 数値・ロゴ・環境バッジ（公開サイトは `bold` とともに 700） |
| `--line-height` | 1.7 | 本文（日本語の読みやすさのため広め） |
| `--line-height-tight` | 1.4 | 見出し・ボタン・入力欄・表 |

### 2.3 余白・大きさ・角丸・線・レイアウト

| トークン | 値 | 使う場面 |
|---|---|---|
| `--space-2xs` | 4px | タブの間、バッジの間 |
| `--space-xs` | 6px | ラベルと入力欄の間 |
| `--space-sm` | 8px | 横並び（`.row`）の間、入力欄の上下 |
| `--space-md` | 12px | 縦並び（`.stack`）の間、表のセル、入力欄の左右 |
| `--space-lg` | 16px | カードの間、ボタンの左右、ページの左右 |
| `--space-xl` | 20px | フォームの項目の間 |
| `--space-2xl` | 24px | カードの内側、タブの下 |
| `--space-3xl` | 32px | 大きな区切り |
| `--space-4xl` | 48px | ページの下 |
| `--control-height` | 40px | 入力欄・ボタンの高さ（横並びでそろう） |
| `--control-height-sm` | 32px | 小さいボタン（`.small-btn`） |
| `--check-size` | 1.125rem | チェックボックス・ラジオボタン（1行目の中央にそろえる） |
| `--header-height` | 56px | 上部のヘッダー |
| `--tab-height` | 44px | 管理画面のタブ（`.tabs a`） |
| `--sidebar-width` | 248px | 管理コンソールの左のメニュー（`.console-sidebar`。狭い画面で引き出すときは画面の 85% まで） |
| `--avatar-size` / `--avatar-size-sm` / `--avatar-size-lg` | 32px / 24px / 40px | 人の丸いアイコン（`.avatar` / `.avatar.sm` / `.avatar.lg`） |
| `--icon-size` / `--icon-size-sm` | 1.25rem / 1rem | ボタン・メニューの中のアイコン（20px）／入力欄の中のアイコン（16px） |
| `--dot-size` | 8px | 状態の点（`.status-dot`）・未読の点（`.icon-button.has-dot`） |
| `--label-width` | 12em | 横並びのフォーム（`.form.aligned`）の項目名の列 |
| `--file-drop-icon-size` / `--file-drop-min-height` | 3rem / 8.5rem | ファイルのドロップ領域（`.file-drop`）の丸いアイコン・高さの最小（ファイルを重ねても高さが変わらないように） |
| `--icon-search` | 虫めがねの形（SVG） | `.search-field` の虫めがね。`mask` で形だけ使い、色はトークンで付ける。独自に描いたもの（§3.12） |
| `--icon-select` | 下向きの矢印（SVG） | `select` の矢印。背景画像で使う。公開サイトでは使わず、ブラウザの既定のまま |
| `--radius-sm` | 2px | バッジ・小さいボタン・候補 |
| `--radius-md` | 4px | 入力欄・ボタン・`.box`・`fieldset`・ヘッダーのロゴ |
| `--radius-lg` | 6px | 囲み（注意のカード、リンクの `.tile`、ドロップ領域） |
| `--radius-xl` | 8px | ダイアログ（`.dialog`）。公開サイトの角丸は 4 / 8 / 12 / 24px |
| `--radius-block` | 28px | 公開サイトの色面の、1つだけ大きく丸める角（`.photo-block`・`.color-band`） |
| `--radius-full` | 999px | 丸いボタン（表示の切り替え） |
| `--border-width` / `--border` | 1px / 1px solid border 色 | 入力欄・ボタンの枠（`border: var(--border)`） |
| `--divider` | 1px solid divider 色 | 区切り線（`border-bottom: var(--divider)`） |
| `--focus-ring` | 内側から 白 1px・`--color-brand-current` 2px・白 1px（`box-shadow`） | ボタン・リンクのキーボードフォーカス（`:focus-visible`）と入力欄のフォーカス。`outline` は Windows のハイコントラスト表示のために透明で残す |
| `--shadow-card` | 1px の細い線（`box-shadow`） | 囲みの線（リンクの `.tile`、アプリの側の囲み）。公開サイトではぼかした薄い影 |
| `--card-surface` / `--card-rule` / `--card-radius` / `--card-shadow` | 透明 / 1px の濃い線 / 0 / なし | カード（`section`・`.card`・`.table-card`）の地・上の罫線・角丸・影。公開サイトは白い面と影 |
| `--card-pad-x` / `--card-gap` | 0px / 32px | カードの左右の余白・下の余白。公開サイトは 24px / 16px |
| `--tile-arrow` | なし | リンクの `.tile` の右上の印。公開サイトだけ「→」 |
| `--shadow-float` | 近くに落ちる影 | 画面に浮かせる要素（候補リスト） |
| `--shadow-popup` | いちばん強い影 | ダイアログ |
| `--z-dropdown` / `--z-header` / `--z-drawer` / `--z-toast` | 90 / 100 / 110 / 200 | 重なりの順：ドロップダウン（`.dropdown-menu`）→ ヘッダー → 狭い画面で引き出す左のメニュー → 短い知らせ（`.toast-region`） |
| `--transition` | 0.2s ease | マウスを載せたときの色の変化 |
| `--layout-narrow` | 640px | 1つのことだけをするページの幅（`main.narrow`。ログイン・申請）・会員向けの画面のフォーム（`.form`）の幅 |
| `--layout-member` | 1040px | 会員向け画面の本文の幅（`main`）。ヘッダーは画面いっぱいに広げる |
| `--layout-wide` | 1200px | 管理画面の幅（`main.wide`）・ホームページの帯の幅（`.container.wide`） |
| `--layout-reading` | 820px | 長い文章（`.prose`）の1行の長さ（`.container.reading`。左右の余白は別） |
| `--layout-console` | 1600px | 共通 UI では使わない（管理コンソールの本文 `main.console-main` は最大幅を設けない）。アプリが参照している場合のために残す。新しく使わない |
| `--layout-dialog` | 440px | ダイアログの幅（狭い画面では左右に `--space-lg` を残して縮む） |
| `--layout-toast` | 28rem | 短い知らせ（`.toast-region`）の幅 |
| `--tile-min` | 200px | `.tiles` の1枚の最小幅 |
| `--column-min` | 300px | `.grid2` の1列の最小幅 |
| `--table-cell-max` | 16em | 狭い画面（640px 以下）での表の列の最大幅（`.table-wrap` の中） |

ブレークポイントは **640px と 980px の2段**（media query では `var()` を使えないので値を直接書く）：

- **640px**（`@media (max-width: 640px)`。スマートフォン）：カードとページの余白を詰め、ヘッダーのログイン中の人をアイコンだけにする
- **980px**（`@media (max-width: 980px)`。タブレット）：ヘッダーのメニュー（`.header-nav`）を隠してハンバーガーメニューに切り替える。640px を境にすると、メニューを横に並べるには狭すぎる

使う側で幅に応じた見た目を追加するときも、この2つの値を使う。
