// アプリの書体（IBM Plex Sans JP の 400・500）を @fontsource/ibm-plex-sans-jp から複製し、css/fonts.css を作成する。
// 使い方：npm run build:fonts（@fontsource の版を上げたときだけ。作成したファイルはコミットする）
//   - 書体のファイルは変更しない（SIL OFL 1.1。名前「Plex」は予約されているため、独自に文字を減らしたものは作らない）
//   - 1つの太さは 124 個に分かれていて、ブラウザは画面に出る文字の分だけを読み込む（unicode-range）
//   - ?no-inline は、Vite が 4KB 未満のファイルを data: に変えるのを防ぐ（各アプリの CSP の font-src 'self' で止められる）。CDN 用は build-site.mjs が外す
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url).pathname;
const from = `${root}node_modules/@fontsource/ibm-plex-sans-jp`;
const { version } = JSON.parse(readFileSync(`${from}/package.json`, 'utf8'));
const dir = `ibm-plex-sans-jp-${version}`;
const out = `${root}fonts/${dir}`;

const faces = (weight) =>
  [...readFileSync(`${from}/${weight}.css`, 'utf8').matchAll(/@font-face\s*\{([^}]*)\}/g)].map(([, body]) => {
    const file = body.match(/url\(\.\/files\/([\w-]+\.woff2)\)/)?.[1];
    const range = body.match(/unicode-range:\s*([^;]+);/)?.[1];
    if (!file || !range) throw new Error(`${weight}.css の形が変わっています。このスクリプトを修正してください`);
    const name = file.replace('ibm-plex-sans-jp-', '').replace(`-${weight}-normal`, '');
    return { weight, file, name: `${weight}-${name}`, range: range.replace(/\s+/g, '') };
  });

const [normal, bold] = [faces(400), faces(500)];
if (normal.length !== bold.length) throw new Error('400 と 500 の分け方が異なります');

rmSync(`${root}fonts`, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(`${from}/LICENSE`, `${out}/LICENSE`);
// 同じ範囲の 400 と 500 を隣に並べる（圧縮が効き、CSS の転送量が減る）
const rules = normal.flatMap((n, i) => [n, bold[i]]).map((f) => {
  cpSync(`${from}/files/${f.file}`, `${out}/${f.name}`);
  return `@font-face{font-family:'IBM Plex Sans JP';font-weight:${f.weight};font-display:swap;src:url('../fonts/${dir}/${f.name}?no-inline') format('woff2');unicode-range:${f.range}}`;
});
writeFileSync(
  `${root}css/fonts.css`,
  `/* アプリの書体（IBM Plex Sans JP ${version}、SIL OFL 1.1）。scripts/build-fonts.mjs が作成する。直接編集しない */\n${rules.join('\n')}\n`,
);
console.log(`css/fonts.css と fonts/${dir}/（${rules.length} 個）を書き出しました`);
