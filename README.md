# @seeds-alumni/ui

SEEDS同窓会のサービスで共通に使う UI です。マイポータル・会員管理システム（[seeds-alumni-idaas](https://github.com/seeds-alumni/seeds-alumni-idaas)）・SEEDS-TOTP などで、同じ見た目と同じ画面の型を使えるようにします。

- **トークンと CSS**（`css/`）：色・余白・角丸などの値と、素の HTML でも使えるクラス
- **React の骨組みの部品**（`src/` → `dist/`）：画面の枠（会員向け・管理コンソール）・カード・一覧・詳細・ダッシュボード・フォームの1項目・ログインの入口・ファイルのドロップ領域・ダイアログ・短い知らせ
- **素の HTML 向けのスクリプト**（`js/theme.js`・`js/nav.js`・`js/console.js`）：ライト・ダークの切り替え、ハンバーガーメニューの開閉、管理コンソールの左のメニューとドロップダウン
- **ルールの確認**（`bin/seeds-ui-check.mjs`）：インライン style・色の値の直接記述・存在しないクラスなどを CI で検出する

保守を続けられる範囲にするため、細かい部品を多数持つデザインシステムにはせず、**画面の骨組みに絞って**います。ブランド色は深緑です。

## 環境と URL

| 公開しているもの | URL |
|---|---|
| Storybook（部品の見本） | https://ui.seeds-alumni.jp/ |
| デモ（画面の型） | https://ui.seeds-alumni.jp/demo/ （素の HTML）・https://ui.seeds-alumni.jp/demo/react （React） |
| CDN の CSS と JS | `https://ui.seeds-alumni.jp/v2/`（バージョンは `/v2/version.txt`。`/v1/` は 1.14.0 で固定） |

公開しているのは main だけで、開発環境はありません。PR ごとに Cloudflare Pages のプレビューが作成されます。

## 読む順番

目的に合わせて、1つ目の文書から読みます。すべての文書は **[docs/README.md](docs/README.md)** にあります。

| 目的 | 読む文書 |
|---|---|
| 画面を作成する | [docs/usage.md](docs/usage.md)（取り込み方）→ [docs/catalog.md](docs/catalog.md)（部品と組み方） |
| 文言を書く | [docs/writing.md](docs/writing.md)（SEEDS同窓会のすべてのリポジトリの正） |
| 共通 UI を変更・公開する | [原則](docs/catalog/principles.md) → [ルールと変更の手順](docs/catalog/rules.md) → [docs/deploy.md](docs/deploy.md) |

## 現在の状態

- 公開中。メジャーバージョンは 2 で、いまのバージョンは `package.json` の `version`
- 同じメジャーバージョンのあいだは、クラスの削除や意味の変更をせず、追加だけにします。次のメジャーバージョンでまとめて変更する候補は [docs/deploy.md](docs/deploy.md) の 3 章
- 使っているリポジトリは [CLAUDE.md](CLAUDE.md) の「使っているところ」

## 開発

```bash
npm install
npm run storybook   # 見本を表示しながら修正する（http://localhost:6006）
npm run dev:demo    # 画面の型のデモを表示する
npm run check       # ルールの確認（カタログとの食い違いも）
npm run typecheck
npm run build       # dist/ を書き出す（Git に入れる）
npm run build:site  # 公開するサイトを site/ に作成する
```

ロゴ（`seeds-logo.svg` など）は提供元の決まりがあるため、このリポジトリには含めていません。各アプリの側に置いてください。

## ライセンス

[MIT License](LICENSE)（© 2026 大阪大学SEEDSプログラム同窓会）。

- ロゴなど同窓会の商標・ブランドの素材は、このライセンスの対象外です（このリポジトリにも含めていません）
- アプリの書体（`fonts/`）は [IBM Plex Sans JP](https://github.com/IBM/plex)（© 2017 IBM Corp.）で、ライセンスは SIL Open Font License 1.1 です。全文は `fonts/` の各フォルダの `LICENSE`
- デモ（`demo/`）のアイコンは [Lucide](https://lucide.dev/) から複製したもので、ライセンスは ISC（一部は Feather 由来で MIT）です。全文は [demo/LICENSE-lucide.txt](demo/LICENSE-lucide.txt)。共通 UI の CSS・JS・React の部品はアイコンを含みません
