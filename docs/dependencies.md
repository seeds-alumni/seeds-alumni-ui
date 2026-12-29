# 依存ライブラリの更新（Dependabot）の対応

設定は `.github/dependabot.yml`。seeds-alumni-idaas の `docs/dependencies.md` と同じ方針で、このリポジトリだけの違いを「このリポジトリでは」に書く。

## 1. 届く PR

| PR | いつ | 中身 |
|---|---|---|
| Storybook | 月1回 | `storybook` と `@storybook/*`（必ず一緒に上げる） |
| マイナー・パッチ | 月1回 | それ以外の npm のマイナー・パッチをまとめたもの |
| GitHub Actions | 月1回 | `actions/*` など（メジャーも含む） |
| 脆弱性の修正 | 随時 | 設定と関係なく届く |

npm のメジャーアップデートは届かない。必要になったら手作業で上げる（§3）。

## 2. 対応のしかた

1. **CI が成功していれば、マージする**（マージするのはユーザー。Claude に「Dependabot の PR を見て」と頼むと、確認と下の 3・4 を行う）
   - 見た目に関わるもの（Vite・React・Storybook）は、Cloudflare Pages のプレビュー（PR に表示される URL）で Storybook を一度開き、表示が崩れていないか確認する
   - GitHub Actions のメジャーは、リリースノートで「動作する Node のバージョンが変わる」程度か確認する
2. **脆弱性の修正は、1週間以内にマージする**
3. **CI が失敗したら**、Dependabot の PR に手でコミットしない（Dependabot が PR を再作成できなくなる）
   - 一緒に上げるべきものが別の PR に分かれた（`ERESOLVE`・`peer` のエラー）→ `dependabot.yml` のグループを修正する PR を出し、マージ後に古い PR を閉じる。GitHub → **Insights** → **Dependency graph** → **Dependabot** → 対象の行の **Last checked** → **Check for updates** で PR を再作成させる
   - コードの修正が必要 → 更新とその修正を1つの PR にして Claude が出し、Dependabot の PR は理由を書いて閉じる
4. **ロックファイルが衝突した**（先に別の PR をマージした）→ PR に `@dependabot rebase` とコメントする
5. マージの順番は GitHub Actions → npm（CI の土台を先に新しくする）

## 3. メジャーアップデート（手作業）

半年に1回程度、または問題が起きたときに、Claude に「〇〇をメジャーアップデートして」と頼む。1つのライブラリ（と一緒に上げるもの）ごとに1つの PR にして、リリースノートで破壊的変更を確認し、チェック・ビルド・見た目を確認する。

## 4. このリポジトリでは

- 依存はすべて開発用（devDependencies）で、使う側（idaas など）には入らない。**依存の更新だけならバージョンを上げず、タグも付けない**。`dist/` が変わったとき（TypeScript の更新で出力が変わったなど）と、`peerDependencies`（React）を変えたときだけバージョンを上げる
- CI は「ルール・型・`dist/` が古くないか」を見る。Storybook とデモのビルドは Cloudflare Pages が PR ごとに行うので、Pages のチェックも成功していることを確認する
- `package.json` の `overrides` で、Storybook が使う `@joshwooding/vite-plugin-react-docgen-typescript` の `glob` を 14 に上げている。glob 13・minimatch 10 に脆弱性（GHSA-qxr8-q827-836c・GHSA-g3hv-75wg-m249 など）があり、`npm audit fix` では上がらないためである。Storybook がこのプラグインの新しいバージョンを使うようになったら削除する
