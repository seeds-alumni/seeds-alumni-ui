# 公開サイトの見た目

共通 UI のカタログの一部（§3.10）。ほかの章と早見表は [カタログの目次](../catalog.md) にある。

## 3.10 公開サイトの見た目（`data-look="site"`、`site.css`）

同窓会のホームページのような**公開サイトだけ**で使う見た目。マイポータル・管理画面・ツールでは使わない。

**使い方**：`<html lang="ja" data-look="site">` にし、`<head>` で Noto Sans JP を読み込む（共通 UI が配布するのはアプリの書体だけ）。

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap">
```

**`data-look="site"` で変わるもの**（クラスは同じ）：

| もの | アプリ | 公開サイト |
|---|---|---|
| ページの地（`--color-bg`） | 白（ダークは #151816） | 白（ダークは #151716） |
| 書体（`--font-family`） | IBM Plex Sans JP（本文 400・見出し 500） | Noto Sans JP（本文 400・見出し 700）、字間 0.02em |
| ヘッダー（`.app-header`） | 高さ 56px・深緑の地に白い文字 | 高さ 72px・白い地に黒い文字。ロゴの画像は高さ 40px（狭い画面は 34px） |
| 題名の帯（`.page-head`） | 白い地・影 | 淡い灰色の地（`--color-band`）・影なし。題名は `--font-size-2xl` |
| 文章（`.prose`） | カード（`.card.prose`）に入れる | **カードに入れず**白い地に直接置く。h2 は大きく黒い下線、h3 は左に深緑の線 |
| フッター（`.app-footer`） | 白い地・上に線 | 淡い灰色の地。段組み（`.app-footer-nav`）と黒い帯（`.app-footer-bar`）を使う |

**決めごと**：

- **カード（`.card`・`.tile`・`section`）と影を使わない**。区切りは白と淡い灰色の帯（`.band` / `.band.soft`）の切り替えと罫線
- **色面は深緑だけ**。画面の端から伸びて角を1つだけ大きく丸める（`--radius-block`）。1ページに使うのは写真の後ろ（`.photo-block`）と案内の帯（`.color-band`）の2か所まで
- **リンクの目印は丸い矢印（`.arrow-dot`）にそろえる**。「→」の文字や別のアイコンを混ぜない
- 欧文の見出し（`.heading-en`）はトップの区画の見出しだけに使う（News・About など、区画の名前そのもの）
- 写真は実際の活動の写真を使う。生成した画像・飾りのイラストは入れない

| クラス | 使う場面 |
|---|---|
| `.band` / `.band.soft` | トップなどの区画（上下に大きな余白）。`soft` は淡い灰色の地。中に `.container.wide` を置く。色面（`.photo-block`・`.color-band`）が画面の端からはみ出す分をここで切るので、色面は必ず `.band` の中に置く |
| `.split` | 左に見出し（17rem）、右に中身の2段組み。980px 以下は縦に並ぶ |
| `.heading-en` / `.heading-ja` | 区画の見出し。欧文の大きい文字（`<p class="heading-en">News</p>`）の下に、短い線つきの日本語の見出し（`<h2 class="heading-ja">お知らせ</h2>`） |
| `.text-link` | 文字と丸い矢印のリンク（「すべてのお知らせ」など。中に `.arrow-dot.sm`） |
| `.arrow-dot` | 丸い矢印（深緑の丸に白い ›）。リンクの中に `<span class="arrow-dot" aria-hidden="true"></span>`。リンクにマウスを載せると右に少し動く |
| `.arrow-dot.sm` / `.arrow-dot.ink` / `.arrow-dot.on-solid` | 小さい（24px）／濃い灰色（目立たせない行）／色面の上（白い丸に深緑の ›） |
| `.link-list` / `.link-list.cols2` | 罫線で区切ったリンクの一覧（`ul.link-list > li > a`）。下層ページへの入口に、カード（`.tiles`）の代わりに使う。`cols2` は広い画面で2列 |
| `.link-list-title` / `.link-list-desc` | 一覧の1行の題名（太字）／その下の短い説明（なくてもよい）。行の右に `.arrow-dot` |
| `.quick-links` | 大きなリンクボタンの並び（`div.quick-links > a`。濃い灰色の地、右に `.arrow-dot`）。3つまで |
| `.quick-links a.main` | いちばん大事な1つ（深緑の地。矢印は `.arrow-dot.on-solid`） |
| `.photo-block` | 写真の後ろに、画面の左端から伸びる深緑の色面（`figure.photo-block > img + figcaption`）。写真は 16:9（狭い画面は 3:2）に切り抜く。切り抜く位置は使う側の CSS の `object-position` で決める |
| `.color-band` | 画面の右端まで伸びる深緑の色面。案内を左右に並べる（狭い画面は縦）。`.band` の中の `.container` に置く |
| `.color-band-item` / `.color-band-label` / `.color-band-link` | 色面の中の1つの案内（`h2` と `p`）／その上の小さい欧文のラベル／下線つきのリンク（中に `.arrow-dot.sm.on-solid`） |
| `.app-footer-nav` / `.app-footer-heading` | フッターの段組みのサイトマップ（`nav.app-footer-nav > div > p.app-footer-heading + ul`） |
| `.app-footer-bar` | フッターのいちばん下の黒い帯（著作権の行。`.app-footer-copy` の代わり） |

```html
<div class="band soft">
  <div class="container wide split">
    <div>
      <p class="heading-en">About</p>
      <h2 class="heading-ja">同窓会について</h2>
    </div>
    <ul class="link-list cols2">
      <li><a href="/about/overview"><span class="link-list-title">団体概要</span><span class="link-list-desc">名称・所在地・目的など</span><span class="arrow-dot" aria-hidden="true"></span></a></li>
    </ul>
  </div>
</div>
```

見本はデモの `/demo/site`（素の HTML）と Storybook の「画面の型 → 公開サイトのページ」。
