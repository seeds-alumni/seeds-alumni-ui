## 導入のしかた

共通 UI を、アプリやサイトに取り込む手順です。

- [React のアプリ（seeds-alumni-idaas など。Vite）](#react-のアプリseeds-alumni-idaas-などvite)
- [素の HTML のサイト（SEEDS-TOTP・同窓会のホームページなど）](#素の-html-のサイトseeds-totp同窓会のホームページなど)
- [ヘッダーのメニューとハンバーガーメニュー（ページがいくつもあるサイト）](#ヘッダーのメニューとハンバーガーメニューページがいくつもあるサイト)
- [公開サイトのページ（パンくず・題名の帯・文章・フッター）](#公開サイトのページパンくず題名の帯文章フッター)
- [管理コンソール（左のメニューのある管理画面）](#管理コンソール左のメニューのある管理画面)

取り込み方は2つあり、共通 UI の変更が反映される時期が違います。

| 使う側 | 取り込み方 | 変更が反映される時期 |
|---|---|---|
| React のアプリ | GitHub の**タグ（バージョン）を指定**して npm で取り込む | 使う側でバージョンを上げたとき |
| 素の HTML のサイト | CDN の `/v2/` を読み込む | 共通 UI の main へのマージから最長1時間 |

以下の例の `vX.Y.Z` は、使うバージョンのタグに置き換えます。最新のバージョンは、このリポジトリの `package.json` の `version` か `https://ui.seeds-alumni.jp/v2/version.txt` で確認できます。

### React のアプリ（seeds-alumni-idaas など。Vite）

1. GitHub のタグを指定してインストールする（npm では公開していない）

   ```bash
   npm install "@seeds-alumni/ui@github:seeds-alumni/seeds-alumni-ui#vX.Y.Z"
   ```

   バージョンを上げるときも同じコマンドを使う。`package.json` を書き換えて `npm install` するだけでは、`package-lock.json` と `node_modules` が古いバージョンのまま残る

2. 入口で CSS を読み込み、部品を使う

   ```tsx
   import '@seeds-alumni/ui/css';
   import { AppShell, Card } from '@seeds-alumni/ui';
   ```

3. `index.html` の `<head>` に、表示（ライト・ダーク）を描画の前に戻すスクリプトを置く（ちらつき防止）

   ```html
   <meta name="color-scheme" content="light dark" />
   <script>
     try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}
   </script>
   ```

4. アプリだけの見た目は、アプリの CSS のフォルダ（例：`web/src/design/`）に置く。値はトークンから組み立て、色の値はアプリのトークンのファイルにだけ書く
5. CI でルールを確認する（`seeds-ui-check` はこのパッケージに含まれている）

   ```json
   "check:design": "seeds-ui-check --src web/src --css web/src/design --tokens web/src/design/tokens.css --doc docs/design-system.md"
   ```

### 素の HTML のサイト（SEEDS-TOTP・同窓会のホームページなど）

公開先（CDN）から読み込みます。`<head>` に、CSS より前に `theme.js` を置きます（`defer` を付けない）。

```html
<meta name="color-scheme" content="light dark" />
<script src="https://ui.seeds-alumni.jp/v2/theme.js"></script>
<link rel="stylesheet" href="https://ui.seeds-alumni.jp/v2/seeds.css" />
```

- `/v2/` はメジャーバージョンが 2 のあいだの最新です。`/v1/` は 1.14.0 の見た目のまま残してあり、更新しません。同じメジャーバージョンの中では、クラスの削除や意味の変更をしません。バージョンを固定する場合は、`npm pack` などで取り出した `css/` をサイトに置いてもかまいません
- ヘッダーは次のマークアップをそのまま使います（React の `<AppHeader>` と同じ）。表示の切り替えは `theme.js` が `button.theme-toggle` に付けます
- ログイン中の人（`details.dropdown.account`）は、React の `<AccountMenu>` と同じ形にします（`docs/catalog.md` §3.0）。メニューの外を押すか Esc で閉じる動作は `console.js` が付けます（`<script src="https://ui.seeds-alumni.jp/v2/console.js" defer></script>`）
- 1つのことだけをするページ（ログイン・申請のフォーム）は `<main class="narrow">`（640px）、会員向けのふつうのページは `<main>`（1040px）にします

```html
<header class="app-header">
  <div class="app-header-inner">
    <a class="brand" href="/"><span class="brand-mark" aria-hidden="true">S</span><span class="brand-name">SEEDS-TOTP</span></a>
    <!-- ロゴの画像を出すとき：<a class="brand" href="/"><img class="brand-mark" src="/brand/seeds-logo.svg" alt="" height="32"><span class="brand-name">SEEDS-TOTP</span></a>（画像は各サイトに置く） -->
    <!-- 本番以外だけ：<div class="env-badge" role="note" aria-label="この画面は開発環境です">開発環境</div> -->
    <div class="header-actions">
      <details class="dropdown account">
        <summary class="person" aria-label="アカウントのメニュー（山田 太郎（15001）、会員）">
          <span class="avatar" aria-hidden="true">山</span>
          <span class="person-text"><span class="person-name">山田 太郎（15001）</span><span class="person-sub">会員</span></span>
        </summary>
        <div class="dropdown-menu end">
          <!-- 狭い画面（640px 以下）ではヘッダーにアイコンだけを出すので、氏名とロール名をメニューの一番上に出す -->
          <div class="account-who" aria-hidden="true"><strong>山田 太郎（15001）</strong><span>会員</span></div>
          <a href="/auth/logout">ログアウト</a>
        </div>
      </details>
      <button class="theme-toggle"></button>
    </div>
  </div>
</header>
<main>
  <section><h2>カードの見出し</h2>…</section>
</main>
```

### ヘッダーのメニューとハンバーガーメニュー（ページがいくつもあるサイト）

広い画面ではヘッダーにメニューを横に並べ（`.header-nav`）、980px 以下では右端の3本線のボタンでヘッダーの下にメニューを画面いっぱいに開きます（クラスは `docs/catalog.md` §3.4）。React では `<AppHeader nav={…} navFooter={…}>` が同じものを作成します。`<head>` に `nav.js` を追加します（`defer` を付ける）。

```html
<script src="https://ui.seeds-alumni.jp/v2/nav.js" defer></script>
```

```html
<header class="app-header wide">
  <div class="app-header-inner">
    <a class="brand" href="/">…</a>
    <!-- 広い画面のメニュー（980px 以下では隠れる）。いまいるセクションは .active、下にページがある項目は .has-children -->
    <nav class="header-nav" aria-label="メニュー">
      <ul>
        <li class="header-nav-item"><a href="/news/">お知らせ</a></li>
        <li class="header-nav-item has-children active">
          <a href="/about/">同窓会について</a>
          <ul class="header-nav-sub">
            <li><a href="/about/overview" aria-current="page">団体概要</a></li>
          </ul>
        </li>
      </ul>
    </nav>
    <div class="header-actions">
      <a class="button primary small-btn" href="https://id.example.jp/">会員ログイン</a>
      <button type="button" class="theme-toggle"></button>
      <button type="button" class="nav-toggle" aria-controls="nav-screen" aria-expanded="false" aria-label="メニューを開く"><span class="nav-toggle-bars" aria-hidden="true"></span></button>
    </div>
  </div>
</header>
<!-- ヘッダーの外の直後に置く -->
<div class="nav-screen" id="nav-screen" hidden>
  <nav class="nav-screen-inner" aria-label="メニュー">
    <ul class="nav-screen-list">
      <li><a href="/">ホーム</a></li>
      <li>
        <div class="nav-screen-row">
          <a href="/about/">同窓会について</a>
          <!-- いまのページがこの下にあるときは aria-expanded="true" にして開いておく -->
          <button type="button" class="nav-screen-expand" aria-controls="nav-about" aria-expanded="false" aria-label="同窓会についての下のページ"></button>
        </div>
        <ul id="nav-about" hidden>
          <li><a href="/about/overview" aria-current="page">団体概要</a></li>
        </ul>
      </li>
    </ul>
    <div class="nav-screen-footer">
      <div class="nav-screen-theme">表示（ライト・ダーク）<button class="theme-toggle"></button></div>
      <a class="button primary" href="https://id.example.jp/">会員ログイン</a>
    </div>
  </nav>
</div>
```

- ヘッダーに `.header-nav` があると、画面の幅に応じて自動で切り替わります
  - 981px 以上：`.nav-toggle` と `.nav-screen` が隠れます。開いていたメニューは `nav.js` が閉じます
  - 980px 以下：`.header-nav` とヘッダーの `.theme-toggle` が隠れます。表示の切り替えはメニューの中の `.nav-screen-theme` に置きます（`theme.js` はどちらのボタンにも対応します）
- `.header-nav` を置かない場合、`.nav-toggle` は常に表示されます（表示する画面の幅は使う側の CSS で決める）

### 公開サイトのページ（パンくず・題名の帯・文章・フッター）

ホームページのような公開サイトは、`main.full` で本文の幅の決まりを解除し、帯ごとに `.container` で幅を決めます。フッターは `body` の直下に置くと、短いページでも画面の下端に寄ります。

`<html data-look="site">` を付けると公開サイトの見た目（白い地・Noto Sans JP・色面）になります。その場合は文章をカードに入れず（`<article class="prose">`）、区画・色面・丸い矢印などの部品を使います。部品と Noto Sans JP の読み込み方は `docs/catalog.md` §3.10、見本は `/demo/site` です。

次の例は、`data-look` を付けないときの形です。

```html
<body>
  <header class="app-header wide">…</header>
  <div class="nav-screen" id="nav-screen" hidden>…</div>
  <main class="full">
    <div class="page-head">
      <div class="container reading">
        <nav class="breadcrumb" aria-label="現在地">
          <ol>
            <li><a href="/">ホーム</a></li>
            <li><a href="/about/">同窓会について</a></li>
            <li><span aria-current="page">設立経緯</span></li>
          </ol>
        </nav>
        <h1>設立経緯</h1>
        <!-- 記事なら：<p class="page-meta"><time datetime="2026-11-10">2026年11月10日</time><span class="badge none">お知らせ</span></p> -->
      </div>
    </div>
    <div class="container reading">
      <article class="card prose">
        <h2>見出し</h2>
        <p>Markdown を変換した本文…</p>
      </article>
      <div class="tiles">
        <a class="tile" href="/about/overview"><strong class="tile-title">団体概要</strong><span class="muted small">名称・所在地・目的</span></a>
      </div>
    </div>
  </main>
  <footer class="app-footer wide">
    <div class="app-footer-inner">
      <div>
        <p class="app-footer-name">大阪大学SEEDSプログラム同窓会</p>
        <p class="muted small">所在地</p>
      </div>
      <nav aria-label="サイトの案内">
        <ul><li><a href="/about/">同窓会について</a></li><li><a href="/contact">お問い合わせ</a></li></ul>
      </nav>
    </div>
    <p class="app-footer-copy">© 大阪大学SEEDSプログラム同窓会</p>
  </footer>
</body>
```

ルールの確認は、Node があれば次のように実行できます。`class="…"`・`style="…"` と文言を確認します。記事の本文を文言の確認から除く場合は、`--writing-src` で対象のフォルダを指定します。

```bash
npx -p github:seeds-alumni/seeds-alumni-ui#vX.Y.Z seeds-ui-check --src . --css design --doc README.md
```

### 管理コンソール（左のメニューのある管理画面）

React では `<ConsoleShell>` が枠を作成します（`docs/catalog.md` §3.11・§4.6）。素の HTML では `demo/console.html` のマークアップをもとにし、`<head>` に `console.js` を追加します（`defer` を付ける）。ドロップダウン（`details.dropdown`）だけを使うページでも読み込みます。

`console.js` は次の動作を担当します。

- 狭い画面での左のメニューの開閉
- ⌘K / Ctrl+K での全体の検索への移動と、キーの案内（`data-shortcut`）の OS に合わせた表示
- ドロップダウンの外を押すか Esc で閉じる動作

```html
<script src="https://ui.seeds-alumni.jp/v2/console.js" defer></script>
```

```html
<div class="console">
  <header class="console-header">
    <div class="console-header-inner">
      <button type="button" class="nav-toggle" aria-controls="console-sidebar" aria-expanded="false" aria-label="メニューを開く"><span class="nav-toggle-bars" aria-hidden="true"></span></button>
      <a class="brand" href="/admin"><span class="brand-mark" aria-hidden="true">S</span><span class="brand-name">SEEDS同窓会</span></a>
      <span class="tag brand">管理コンソール</span>
      <div class="console-search" role="search"><span class="search-field"><input type="search" aria-label="設定・会員を検索" placeholder="設定・会員を検索" /><kbd class="kbd" data-shortcut="K">Ctrl K</kbd></span></div>
      <div class="header-actions">
        <a class="icon-button" href="/help" aria-label="ヘルプ"><svg …></svg></a>
        <button class="theme-toggle"></button>
      </div>
    </div>
  </header>
  <div class="console-scrim" hidden></div>
  <nav class="console-sidebar" id="console-sidebar" aria-label="メニュー">
    <div class="side-nav-group">
      <p class="side-nav-label">会員管理</p>
      <ul><li><a href="/admin/members" aria-current="page"><svg …></svg><span>会員</span></a></li></ul>
    </div>
  </nav>
  <main class="console-main">
    <div class="headline">…</div>
    <div class="toolbar">…</div>
    <div class="table-card">…</div>
  </main>
</div>
```

