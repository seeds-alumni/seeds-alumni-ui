# @seeds-alumni/ui

SEEDS同窓会のサービスで共通に使う UI です。マイポータル・会員管理システム（[seeds-alumni-idaas](https://github.com/seeds-alumni/seeds-alumni-idaas)）・SEEDS-TOTP などで、同じ見た目と同じ画面の型を使えるようにします。

- **トークンと CSS**（`css/`）：色・余白・角丸などの値と、素の HTML でも使えるクラス
- **React の骨組みの部品**（`src/` → `dist/`）：画面の枠（会員向け・管理コンソール）・カード・一覧・詳細・ダッシュボード・フォームの1項目・ログインの入口・ファイルのドロップ領域・ダイアログ・短い知らせ
- **素の HTML 向けのスクリプト**（`js/theme.js`・`js/nav.js`・`js/console.js`）：ライト・ダークの切り替え、ハンバーガーメニューの開閉、管理コンソールの左のメニューとドロップダウン
- **ルールの確認**（`bin/seeds-ui-check.mjs`）：インライン style・色の値の直接記述・存在しないクラスなどを CI で検出する

保守を続けられる範囲にするため、細かい部品を多数持つデザインシステムにはせず、**画面の骨組みに絞って**います。ブランド色は深緑です。

## 見本

- Storybook・デモ：`https://ui.seeds-alumni.jp/`（公開の設定は [docs/deploy.md](docs/deploy.md)）
- ローカル：`npm run storybook`（http://localhost:6006）、`npm run dev:demo`

## ドキュメント

| 文書 | 内容 |
|---|---|
| [docs/usage.md](docs/usage.md) | 導入のしかた（React のアプリ・素の HTML・CDN） |
| [docs/catalog.md](docs/catalog.md) | 原則・トークン・クラス・React の部品と画面の型・ルール、画面の組み方の決めごと（一覧・検索・フォーム・空の状態・知らせ）。**画面を作成するときは最初に読む** |
| [docs/writing.md](docs/writing.md) | 画面・メール・エラーの日本語の書き方と用語。SEEDS同窓会のすべてのリポジトリの正 |
| [docs/deploy.md](docs/deploy.md) | 公開（Cloudflare Pages）と版の出し方 |
| [docs/dependencies.md](docs/dependencies.md) | 依存ライブラリの更新（Dependabot）の対応 |
| [docs/history.md](docs/history.md) | いまの形にした理由と、採用しなかった案 |

## 開発

```bash
npm install
npm run storybook   # 見本を表示しながら修正する
npm run check       # ルールの確認（カタログとの食い違いも）
npm run typecheck
npm run build       # dist/ を書き出す（Git に入れる）
npm run build:site  # 公開するサイトを site/ に作成する
```

ロゴ（`seeds-logo.svg` など）は提供元の決まりがあるため、このリポジトリには含めていません。各アプリの側に置いてください。

## ライセンス

[MIT License](LICENSE)（© 2026 大阪大学SEEDSプログラム同窓会）。

- ロゴなど同窓会の商標・ブランドの素材は、このライセンスの対象外です（このリポジトリにも含めていません）
- デモ（`demo/`）のアイコンは [Lucide](https://lucide.dev/) から複製したもので、ライセンスは ISC（一部は Feather 由来で MIT）です。全文は [demo/LICENSE-lucide.txt](demo/LICENSE-lucide.txt)。共通 UI の CSS・JS・React の部品はアイコンを含みません
