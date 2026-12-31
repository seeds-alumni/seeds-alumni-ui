# 管理コンソールの枠

共通 UI のカタログの一部（§3.11）。ほかの章と早見表は [カタログの目次](../catalog.md) にある。

## 3.11 管理コンソール（`console.css`）

画面が多い管理画面の枠。次の3つで組む。

- **上のヘッダー**：サービスの切り替え・サイト名・「管理コンソール」の札・全体の検索・ヘルプ・お知らせ・ログイン中の人
- **左のメニュー**：まとまりごとに小さい見出しを付け、いまの画面は右端の線を切って本文の紙とつなげた見出し札にする
- **本文**：白い地。**PC では最大幅を設けず、左のメニューの右から画面の右端まで使う**

**色は「アプリ」の見た目のまま変更しない**（ヘッダーは深緑、左のメニューは `--color-side`）。

React は `<ConsoleShell>`（§4・§4.6）を使い、クラスを直接は書かない。素の HTML は `demo/console.html` のマークアップと `js/console.js`（CDN の `/v2/console.js`）。

| クラス | 使う場面 |
|---|---|
| `.console` | 枠の一番外側（ヘッダー・左のメニュー・本文の格子）。`body` の直下に置く |
| `.console-header` / `.console-header-inner` | 上に固定するヘッダー（深緑の地）。中は左から `.nav-toggle`（980px 以下だけ出る）・`.app-switcher`・`.brand`・`.tag.brand`（「管理コンソール」）・`.env-badge`・`.console-search`・`.header-actions` |
| `.console-search` | ヘッダーの中央の全体の検索（`div.console-search[role=search] > .search-field`）。⌘K / Ctrl+K で入力欄に移る（右端に `<ShortcutKey k="K" />` で案内。全体の検索を置く管理画面はすべて付ける）。640px 以下では隠す |
| `.console-sidebar` / `.console-sidebar.open` | 左のメニュー（`nav.console-sidebar[aria-label="メニュー"]`。淡い灰緑の地、右に区切り線、本文と別にスクロール）。980px 以下では隠し、`.nav-toggle` で `.open` を付けて引き出す |
| `.side-nav-group` / `.side-nav-label` | メニューのまとまり（`div.side-nav-group > p.side-nav-label + ul > li > a`）。項目は `a` の中に `svg`（20px のアイコン）と文字、右に件数の `.count`。いまの画面は `aria-current="page"` |
| `.console-scrim` | 左のメニューを引き出したときの後ろの幕（押すと閉じる）。`hidden` で隠しておく |
| `.app-switcher` / `.app-switcher-button` / `.app-switcher-dots` | サービスの切り替え（React は `<ConsoleShell apps>`・`<AppSwitcher>`）。ヘッダーの左端、ロゴの左に置く9つの点のボタン（`details.dropdown.app-switcher > summary.app-switcher-button[aria-label="サービスの切り替え"] > span.app-switcher-dots`）。点は CSS で描く |
| `.app-switcher-menu` / `.app-switcher-grid` | 押すと開くメニュー（`div.dropdown-menu.app-switcher-menu > p.dropdown-label + ul.app-switcher-grid`）。サービスを3列に並べる |
| `.app-switcher-item` / `.app-switcher-icon` / `.app-switcher-name` | 1つのサービス（`li > a.app-switcher-item > span.app-switcher-icon + span.app-switcher-name`）。アイコンは Lucide から各アプリに複製したもの（無ければ名前の1文字）。いまのサービスは `aria-current="page"`（緑の四角） |
| `.console-main` | 本文（`main.console-main`。最大幅を設けず、左のメニューの右から画面の右端まで）。中は `.headline` → `.toolbar` → `.table-card` か カード |

決めごと：

- 左のメニューは**2段まで**（まとまりの見出し → 項目）。項目は1つのまとまりに2〜6個。下の段（3段目）は作成せず、画面の中のタブ（`.tabs`）か一覧で分ける
- 項目の名前は画面の題名（`.headline-title`）と同じにする。アイコンは Lucide から各アプリに複製したものを使う（§3.12。共通 UI はアイコンを配布しない）。アイコンだけのメニューにはしない
- ヘッダーの右は、ヘルプ・お知らせ（`.icon-button`）・ログイン中の人（`<AccountMenu>`。§3.0 の `.account`）・表示の切り替えの順
- 1画面の中の構成は §8.1。公開サイトの部品（§3.10）は使わない

サービスの切り替え（`.app-switcher`）の決めごと：

- **管理画面だけ**に置く。会員向けの画面・公開サイトには置かない。SEEDS-NOTE・SEEDS-TOTP など、一覧に載るツールの画面には置く
- 並べるのは、その人に利用の権限があるサービスと、いま開いているサービス。いまのサービスだけになるときは、切り替えを表示しない
- 名前と順番はすべてのサービスで同じにする：「会員管理システム」「イベント管理画面」「会計システム」「SEEDS-NOTE」「SEEDS-POST」「SEEDS-TOTP」
- 行き先は、本番のホスト名で開いていれば本番、それ以外は開発環境
- React の管理画面は、一覧を `serviceApps()`（共通 UI の `SERVICE_APPS`。1.13.0 以降）から作成し、**各アプリに複製しない**。素の HTML の SEEDS-TOTP だけは、同じ一覧を `script.js` に複製している
- サービスを追加するときは、共通 UI の `SERVICE_APPS` を修正してバージョンを上げ、各アプリの共通 UI のバージョンを上げる。SEEDS-TOTP の `script.js` も修正する
