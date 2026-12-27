// 公開するサイト（Cloudflare Pages）を site/ に作成する。docs/deploy.md
//   /            Storybook
//   /demo/       デモ（index.html・site.html・console.html は素の HTML、react.html は React。Pages は .html を除いた URL（/demo/react）に転送する）
//   /404.html    見つからないページ（これが無いと、存在しないパスすべてに Storybook が返る）
//   /v1/         v1 の最後の版（1.14.0）の写し（cdn/v1/。まだ /v1/ を読むサイトのために残す）
//   /v<大きい版>/ CDN として配る CSS と JS（seeds.css は1ファイルにまとめたもの、css/ は分けたもの、theme.js、nav.js、console.js、version.txt は版）
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const run = (cmd, args) => execFileSync(cmd, args, { cwd: root, stdio: 'inherit' });
const pkg = JSON.parse(readFileSync(`${root}package.json`, 'utf8'));
const major = `v${pkg.version.split('.')[0]}`;

rmSync(`${root}site`, { recursive: true, force: true });
run('npx', ['storybook', 'build', '-o', 'site', '--quiet']);
run('npx', ['vite', 'build', '--config', 'demo/vite.config.ts', '--logLevel', 'warn']);
cpSync(`${root}demo/index.html`, `${root}site/demo/index.html`);
cpSync(`${root}demo/site.html`, `${root}site/demo/site.html`);
cpSync(`${root}demo/console.html`, `${root}site/demo/console.html`);

// CDN の CSS と JS
//   - 書体は版の入った /fonts/ に置く（名前が変わらない限り中身も変わらないので、長くキャッシュできる）
const parts = ['tokens', 'base', 'components', 'console', 'site', 'utilities'];
const cdnCss = (file) => readFileSync(file, 'utf8').replaceAll("url('../fonts/", "url('/fonts/").replaceAll('?no-inline', '');
const writeCdn = (dir, version, cssDir, jsDir, names = parts) => {
  const out = `${root}site/${dir}`;
  mkdirSync(`${out}/css`, { recursive: true });
  for (const p of [...names, 'index']) writeFileSync(`${out}/css/${p}.css`, cdnCss(`${cssDir}/${p}.css`));
  for (const f of ['theme', 'nav', 'console']) cpSync(`${jsDir}/${f}.js`, `${out}/${f}.js`);
  const banner = `/* @seeds-alumni/ui ${version} — https://github.com/seeds-alumni/seeds-alumni-ui */\n`;
  writeFileSync(`${out}/seeds.css`, banner + names.map((p) => cdnCss(`${cssDir}/${p}.css`)).join('\n'));
  writeFileSync(`${out}/version.txt`, `${version}\n`);
};
writeCdn(major, pkg.version, `${root}css`, `${root}js`, ['fonts', ...parts]);
cpSync(`${root}fonts`, `${root}site/fonts`, { recursive: true });
writeCdn('v1', '1.14.0', `${root}cdn/v1/css`, `${root}cdn/v1`);

// ヘッダー（Cloudflare Pages の _headers）
//   - 検索エンジンには載せない（クローズドなコミュニティのため。解除するときはユーザーに確認する）。
//     robots.txt で Disallow にはしない（クロールされないと noindex が読まれず、載ったものが消えないため）
// キャッシュ
//   - CDN の CSS・JS は1時間（同じ大きい版の中で修正したときに、1時間で行き渡る）
//   - ファイル名にハッシュが入るもの（/assets/・/demo/assets/）は中身が変わると名前も変わるので、1年・immutable。
//     Pages の既定（max-age=0, must-revalidate）だと、開くたびに 20 個以上のファイルを再度問い合わせる
writeFileSync(
  `${root}site/_headers`,
  [
    '/*',
    '  X-Robots-Tag: noindex',
    ...['v1', major].flatMap((v) => [`/${v}/*`, '  Cache-Control: public, max-age=3600', '  Access-Control-Allow-Origin: *']),
    '/fonts/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '  Access-Control-Allow-Origin: *',
    '/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/demo/assets/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '',
  ].join('\n'),
);

// 404 ページ。これが無いと Pages は「1ページのアプリ」とみなし、存在しないパスすべてに Storybook のトップ（約 2MB）を返す。
// 古いリンクや打ち間違いで Storybook が丸ごと読み込まれ、Storybook の中でさらに Storybook が開くこともある
writeFileSync(
  `${root}site/404.html`,
  `<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <meta name="robots" content="noindex" />
    <script src="/${major}/theme.js"></script>
    <link rel="stylesheet" href="/${major}/seeds.css" />
    <title>ページが見つかりません | SEEDS同窓会の共通 UI</title>
  </head>
  <body>
    <main>
      <section>
        <h2>ページが見つかりません</h2>
        <p class="muted">URL が変わったか、打ち間違いかもしれません。</p>
        <ul class="doc-links">
          <li><a href="/">Storybook（部品ごとの見本）</a></li>
          <li><a href="/demo/react">画面の型のデモ（React）</a></li>
          <li><a href="/demo/">素の HTML のデモ</a></li>
        </ul>
      </section>
    </main>
  </body>
</html>
`,
);
console.log(`site/ を作成しました（CDN：/${major}/seeds.css・/${major}/theme.js・/${major}/nav.js・/${major}/console.js、版 ${pkg.version}）`);
