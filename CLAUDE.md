# CLAUDE.md — seeds-alumni-ui

SEEDS同窓会の共通 UI（トークン・CSS・React の骨組みの部品・素の HTML 向けのスクリプト）。**画面を作成・修正するときは `docs/catalog.md` が正**（目次。本文は `docs/catalog/` に話題別に分けている。「§N」はカタログの章番号）。

<!-- seeds-alumni-common:start（seeds-alumni/.github の claude/common.md の写し。ここを直接編集しない。更新は scripts/claude-common.mjs sync） -->
## SEEDS同窓会の全リポジトリの共通の決まり

正本は [seeds-alumni/.github](https://github.com/seeds-alumni/.github)（人向けは `CONTRIBUTING.md`、AI 向けは `docs/ai.md`）。CI（共通ルール）がこの写しと正本の一致を確認する。

- ユーザーとは日本語でやりとりする。画面・メール・エラーの文・文書も日本語
- **コミットメッセージと PR のタイトルは Conventional Commits**（`種別: 説明`。種別は英語の `feat`・`fix`・`docs`・`refactor`・`test`・`chore`・`ci`・`build`・`perf`・`style`・`revert`、説明は日本語。例：`fix: 受講記録の期を会員番号の期にする`）。PR の中のコミットもマージで履歴に残るので、すべて形式を守る（CI が確認する）
- 作業ブランチから、このリポジトリの既定のブランチ（develop か main。下の「このリポジトリの決まり」）へ PR を出す。既定のブランチ・main に直接 push しない
- 構築（実装）が終わったら PR を出し、ユーザー本人（GitHub の `massasnake`）を入れる：作成者が `massasnake` 本人ならアサイニー、ほかの人・Bot ならレビュアー。付けられなかったら、PR を出したうえでそう伝える
- 画面の日本語は共通 UI の [`docs/writing.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/writing.md)、見た目は [`docs/catalog.md`](https://github.com/seeds-alumni/seeds-alumni-ui/blob/main/docs/catalog.md) に従う。実装後は、変更した画面・メール・エラーの日本語をすべて読み直す
- インライン style・色の値の直書き・ブラウザの `alert()`・`confirm()`・`prompt()` は使わない
- Migration は追加だけ（既存のファイルを書き換えない）
- PR を出す前に、このリポジトリの確認のコマンド（下の「コマンド」）を通す。失敗したまま出さない。通らなかったもの・確認しなかったものは、そう書く
- 秘密の情報（API キー・トークン・`.env`）と会員の個人情報（氏名・メールアドレス・会員番号など）を、コミット・PR・Issue・ログに書かない
- **secret の値の正本は Bitwarden Secrets Manager**。Bitwarden に入れてから `bws-seeds push` で反映し、`wrangler secret put` で直接入れない。secret を増やす・やめるときは先に台帳を直す（`CONTRIBUTING.md` 6 章、seeds-alumni-idaas の `docs/bitwarden.md`）
- 新しいシステム（リポジトリ）を立てるときは `CONTRIBUTING.md` 7 章のとおりにそろえる
- 全体の構成（システム・ドメイン・Logto のアプリ・ポート・Cron の数・Member API の `apps`）の正は seeds-alumni-idaas の `docs/architecture.md`。複数のシステムにまたがる値を変更したら、そこも更新する
- この CLAUDE.md には「いま守ること」と入口だけを書く。決めた経緯は `docs/implementation.md` など、進み具合は Issue・README に置く
<!-- seeds-alumni-common:end -->

## このリポジトリの決まり

**範囲**

- **作り込みすぎない**：共通にするのはトークンと CSS、画面の骨組みの React の部品、小さな共通処理だけ。細かい見た目の React の部品は作成せず、クラスで組む。1つのアプリだけで使う見た目は、そのアプリの側に置く
- **依存を小さく**：実行時の依存は React（peerDependencies）だけ。UI ライブラリ・CSS-in-JS・Tailwind は入れない。Storybook などは devDependencies
- ロゴはこのリポジトリに入れない（提供元の決まり。各アプリに置く）
- アプリの書体（IBM Plex Sans JP）は配布する。`fonts/` と `css/fonts.css` は `npm run build:fonts` が作成するので、直接編集しない
- アイコンは配布しない。各アプリが Lucide の SVG を複製する（`docs/catalog.md` §3.12）
- ライセンスは MIT（© 大阪大学SEEDSプログラム同窓会）。`fonts/` の書体は SIL OFL 1.1（同じフォルダの `LICENSE`）。ほかのプロジェクトのコードを取り込むときは、そのライセンスと両立するか確認する

**見た目**（決めごとは `docs/catalog.md`。理由は `docs/history.md`）

- ブランド色は深緑。変更しない
- 見た目は2つ：アプリ（既定）と、公開サイト（`<html data-look="site">`。§3.10）。アプリの見た目は変更しない。アプリの画面に公開サイトの部品を持ち込まない
- 公開サイトの値の上書きは `css/tokens.css` の末尾、部品は `css/site.css` に置く
- 管理画面の枠は2つ：タブの枠（`<AppShell wide tabs>`）と、管理コンソール（`<ConsoleShell>`。`css/console.css`、§3.11）。どちらもアプリの見た目で、色を変更しない
- 会員向けの画面の幅は 1040px、ログイン・申請だけのページは 640px（`main.narrow`）
- ヘッダーのログイン中の人は、すべてのサービスで `<AccountMenu>` の形にする（§3.0）
- 本番以外の環境は、`<EnvBadge>`（素の HTML は `document.documentElement.dataset.env`）でヘッダーの帯を淡い黄色にする（本番と取り違えないように）
- 一覧・検索・フォーム・空の状態・知らせの組み方は §8

**文言**

- **`docs/writing.md`（UI の日本語の書き方）はこのリポジトリが正**で、ほかのリポジトリはここを指す。用語を追加したら §5・§6 の表に記載する
- 話し言葉の和語の動詞（足す・外す・作る・直す・確かめる など）を使わず、短い書き言葉（漢語）にする。説明文は最小限にする（§2.2。`seeds-ui-check` が一部を検出する）
- 同じものの値を変更するボタンは並べず、「編集」1つと `formDialog()` にする

**変更のしかた**

- 既定のブランチ（PR の向き先）は main
- 色の値は `css/tokens.css` にだけ書く。インライン style は書かない（Storybook の見本も同じ）。`npm run check` が確認する
- クラス・トークン・部品を追加したら `docs/catalog/` の該当する文書に記載し（§7）、`stories/` に見本を追加する
- `dist/` は Git に入れる（Git の依存として、ビルドせずに使えるように）。`src/` を変更したら `npm run build` して一緒にコミットする。CI が食い違いを検出する
- バージョンは `package.json` の `version` とタグ（`v1.2.3`）。クラスの削除・意味の変更はメジャーバージョンを上げて `/v<メジャーバージョン>/` に置く。`/v1/` は `cdn/v1/`（1.14.0 の写し）で固定し、修正しない（`docs/deploy.md`）
- **CDN（`/v2/`）は、タグを待たず、main へのマージから最長1時間で SEEDS-TOTP・ホームページなどに反映される**。`css/`・`js/` の変更は、Storybook と素の HTML のデモ（`/demo/`）で確認してからマージする
- 公開先は Cloudflare Pages（Storybook・デモ・CDN）。`npm run build:site` で `site/` に作成する
- 依存の更新（Dependabot）の対応は `docs/dependencies.md`。依存の更新だけならバージョンを上げない

## コマンド

```bash
npm run typecheck
npm run check       # 色の直書き・インライン style・存在しないクラス・カタログの記載漏れ・文言
npm run build       # src/ を変更したら dist/ を作り直して一緒にコミットする
```

## 使っているところ

全体の構成（システム・ドメイン・本番と dev）は seeds-alumni-idaas の `docs/architecture.md`。

| 取り込み方 | リポジトリ | バージョンを上げたとき |
|---|---|---|
| React（`github:seeds-alumni/seeds-alumni-ui#vX.Y.Z` のタグを指定） | seeds-alumni-idaas・seeds-alumni-event-manager・seeds-alumni-accounting・seeds-alumni-notes・seeds-alumni-mailer。新しいリポジトリのひな形の seeds-alumni-template | 各リポジトリの指定を変更する PR を出す |
| 素の HTML（CDN の `https://ui.seeds-alumni.jp/v2/` を読み込む。`/v1/` のままのサイトは 1.14.0 の見た目で固定） | seeds-alumni-totp-site・seeds-alumni-homepage・seeds-alumni-status | 読み込みの変更は不要。CI の `seeds-ui-check` のバージョンは、各リポジトリの指定を上げる |

- seeds-alumni-desktop-app（SEEDS-DESK。dev のみで動かしている）は共通 UI を使わない。文言だけ `docs/writing.md` に従う
- 素の HTML のサイトだけの見た目は、各リポジトリの CSS に置く：SEEDS-TOTP は `design/totp.css`、ホームページは `theme/site.css`、SEEDS-STATUS は `design/status.css`
- サービスの切り替えの一覧（`src/serviceApps.ts`）を変更したら、SEEDS-TOTP の `script.js` の複製も修正する
