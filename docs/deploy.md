# 公開とバージョンの出し方

## 1. 公開先（Cloudflare Pages）

Storybook・デモ・CDN の CSS と JS を、Cloudflare Pages の1つのプロジェクトで公開する（無料プラン）。

| パス | 中身 |
|---|---|
| `/` | Storybook（部品ごとの見本、カタログ）。上部の「バージョン」で v2 と v1（`cdn/v1/`）の見た目を切り替える。URL に `globals=ui:v1` を付けると、v1 で開く |
| `/demo/` | 素の HTML のデモ。`/demo/site` は公開サイト（ホームページ、`data-look="site"`）の見本、`/demo/console` は管理コンソールの見本 |
| `/demo/react` | 画面の型のデモ（React）。Pages は `.html` を除いた URL に転送する |
| `/v2/seeds.css`・`/v2/theme.js`・`/v2/nav.js`・`/v2/console.js` | CDN として配布する CSS と JS（`/v2/css/*.css` はファイルごとに分けたもの、`/v2/version.txt` はバージョン） |
| `/fonts/…` | アプリの書体（`/v2/css/fonts.css` から読み込む） |
| `/v1/…` | v1 の最後のバージョン（1.14.0）の写し。`cdn/v1/` から作成する。修正しない |

### Pages の設定（作り直すとき。Cloudflare の画面）

1. Cloudflare ダッシュボード → アカウント「seeds-alumni」→ 左メニュー **Workers & Pages** → **Create** → **Pages** タブ → **Connect to Git**
2. GitHub の `seeds-alumni/seeds-alumni-ui` を選択する（Cloudflare の GitHub アプリに、このリポジトリへのアクセスを許可する）
3. **Set up builds and deployments**：
   - Production branch：`main`
   - Framework preset：`None`
   - Build command：`npm ci && npm run build:site`
   - Build output directory：`site`
   - Environment variables：`NODE_VERSION` = `22`
4. **Save and Deploy**。PR ごとにプレビューの URL も自動で作成される
5. 独自ドメイン：プロジェクト → **Custom domains** → **Set up a custom domain** → `ui.seeds-alumni.jp`（`seeds-alumni.jp` のゾーンが同じアカウントにあれば DNS も自動）

### ヘッダーと 404 ページ

`scripts/build-site.mjs` が `site/_headers` と `site/404.html` を作成する。

| パス | ヘッダー | 理由 |
|---|---|---|
| すべて | `X-Robots-Tag: noindex` | クローズドなコミュニティのため、検索エンジンに載せない。解除するときはユーザーに確認する |
| `/v1/*`・`/v2/*` | `Cache-Control: public, max-age=3600`・`Access-Control-Allow-Origin: *` | 修正が1時間で行き渡るようにする |
| `/fonts/*` | `Cache-Control: public, max-age=31536000, immutable`・`Access-Control-Allow-Origin: *` | パスに書体のバージョンが入るので、1年キャッシュしてよい。ほかのサイトから読み込むので CORS が必要 |
| `/assets/*`・`/demo/assets/*` | `Cache-Control: public, max-age=31536000, immutable` | ファイル名にハッシュが入るので、1年キャッシュしてよい |

- `Cache-Control` は、Cloudflare のゾーンの設定（Browser Cache TTL。4時間）に上書きされる。`ui.seeds-alumni.jp` だけ、キャッシュのルール（Caching → Cache Rules。Browser TTL を「配信元の指定に従う」）で上の値のまま返す（2026-12-28）。ルールを消すと4時間に戻る
- `robots.txt` で Disallow にしない。クロールされないと noindex が読まれないため
- `404.html` を必ず作成する。無いと、Pages は存在しないパスすべてに Storybook のトップを返す

### Storybook の文書からのリンク

Storybook の文書（MDX）からデモなど Storybook の外へリンクするときは、`<a href="/demo/react" target="_blank">` のように**絶対パス＋ target** にする。`./` で始まる相対リンクは Storybook が処理してしまい、URL 欄だけが変わって画面が切り替わらない。

## 2. バージョンの出し方

1. 変更の PR で `package.json` の `version` を上げる（修正だけなら 1.0.1、クラス・部品を追加したら 1.1.0、削除や意味の変更をしたら 2.0.0）。`npm run build` で `dist/` も更新して一緒にコミットする
2. main にマージしたら、そのコミットにタグを付けて push する

   ```bash
   git tag v1.1.0 && git push origin v1.1.0
   ```

3. 使う側で `npm install "@seeds-alumni/ui@github:seeds-alumni/seeds-alumni-ui#v1.1.0"` のように新しいタグを指定して入れ直す（`package.json` を書き換えて `npm install` するだけでは、`package-lock.json` と `node_modules` が古いバージョンのまま残る）

素の HTML のサイトのうち `/v2/` を読むものは、タグを待たず、main へのマージ（Pages の再デプロイ）から最長1時間で反映される。`css/`・`js/` の変更は、Storybook とデモ（`/demo/`）で確認してからマージする。

メジャーバージョンを上げると、CDN のファイルは `/v<メジャーバージョン>/` に置かれる。前のメジャーバージョンは、最後の `css/` と `js/` を `cdn/v<メジャーバージョン>/` に複製しておくと、`npm run build:site` がそのまま残す（`cdn/v1/` は 1.14.0 の写し）。使うサイトがすべて移ったら、`cdn/v1/` と Storybook の「バージョン」の切り替え（`stories/uiVersion.ts`）を削除する。

## 3. v2 への移行と、次のメジャーバージョンの候補

v2.0.0 はアプリの見た目を一新したバージョン（`history.md`）。クラスと React の部品の使い方は v1 と同じ。使う側で必要なことは次のとおり。

1. 書体（IBM Plex Sans JP）は v2.1.0 から共通 UI の CSS に含まれる。React のアプリは設定の変更が不要（書体のファイルはアプリの `/assets/` に入る）。素の HTML のサイトは、CSP の `font-src` に `https://ui.seeds-alumni.jp` を追加する
2. React のアプリは `#v2.1.0` 以降を指定してインストールする。素の HTML のサイトは `/v1/` を `/v2/` に変更する（変更するまでは v1 の見た目のまま）
3. ログイン画面・一覧・タブの画面を、ライトとダーク、スマートフォンの幅で確認する

次のメジャーバージョン（v3）の候補：

クラスの削除や意味の変更は、使っているサイトの表示を崩す（`/v2/` を読む素の HTML のサイトは、main へのマージで自動的に変わる）。そのため、同じメジャーバージョンのあいだは**追加だけ**にする。次の変更は v3 を出すときにまとめて行う。

| 変更 | v2 のあいだの代わり |
|---|---|
| `main` の幅（1040px）と余白をなくし、幅は `.container` / `main.wide` などのクラスだけで決める | `main.full` で解除し、中の `.container`（`.wide`・`.reading`）で幅を決める |
| `section` 要素にカードの見た目を付けず、カードは `.card`（React は `<Card>`）だけにする | `section` 以外をカードにするときは `.card`、カードにしない区切りは `div` |

v3 にするときは、idaas で `section` を使っている箇所（`<Card>` 以外）と、totp-site・ホームページの `section`・`main` を先に洗い出す。

