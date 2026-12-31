# カタログ（@seeds-alumni/ui）

SEEDS同窓会のサービス（マイポータル・会員管理システム・SEEDS-TOTP など）で共通に使う見た目のルール。人と AI（Claude Code など）の両方が読む前提で書いている。

画面を作成・修正するときは、「React の部品と画面の型」（§4）と「クラス」（§3）から選択し、新しい見た目を作成しない。

「1.13.0 以降」のような注記は、その機能を使用できる共通 UI のバージョンを表す。注記のないものは 1.11.0 以降のすべてのバージョンにある。

- 実装：`css/`（`tokens.css` → `base.css` → `components.css` → `console.css` → `site.css` → `utilities.css` の順に `index.css` で読み込む）、`src/`（React の部品）
- 素の HTML 向けのスクリプト：`js/theme.js`（表示の切り替え）、`js/nav.js`（ハンバーガーメニュー）、`js/console.js`（管理コンソールの左のメニュー・ドロップダウン）
- 画面の組み方の決めごと（一覧・検索・フォーム・空の状態・知らせ）：§8
- **UI の日本語の書き方（表記規約・用語の統一）：`docs/writing.md`**（すべてのサービスで共通）
- 導入のしかた：`docs/usage.md`（React のアプリ・素の HTML・CDN）
- 見本：Storybook（部品ごと）とデモ（画面の型）。公開先は `docs/deploy.md`
- 検査：`seeds-ui-check`（§6。このリポジトリでは `npm run check`）。カタログと CSS が食い違うと失敗する
- いまの形にした理由と、採用しなかった案：`docs/history.md`

## 早見表

| やりたいこと | 使うもの | 節 |
|---|---|---|
| 会員向けの画面を作成する | `<AppShell>`・`<AccountMenu>`・`<Card>` | [§4.1](catalog/components.md#41-会員向けのページ) |
| ログインの画面を作成する | `<LoginPanel>` | [§4.1](catalog/components.md#41-会員向けのページ) |
| 管理画面の枠を選択する | `<AppShell wide tabs>` か `<ConsoleShell>` | [§1](catalog/principles.md#1-原則)・[§3.11](catalog/console.md#311-管理コンソールconsolecss)・[§4.6](catalog/components.md#46-管理コンソール) |
| 一覧を作成する | `<ListLayout>` か `<CollectionLayout>` | [§4.2](catalog/components.md#42-管理画面の一覧)・[§4.6](catalog/components.md#46-管理コンソール)・[§8.1](catalog/patterns.md#81-一覧コレクションの画面)・[§8.2](catalog/patterns.md#82-検索と絞り込み) |
| 詳細を作成する | `<DetailLayout>` | [§4.3](catalog/components.md#43-管理画面の詳細) |
| 数値を並べる | `<Tiles>` | [§4.4](catalog/components.md#44-ダッシュボード) |
| フォームを作成する | `<Field>`・`.form` | [§4.5](catalog/components.md#45-フォーム)・[§8.3](catalog/patterns.md#83-フォーム)・[§3.3](catalog/classes.md#33-フォーム) |
| 一覧に追加する欄を作成する | `<AddPanel>`・`formDialog()` | [§8.3](catalog/patterns.md#83-フォーム) |
| 利用権のない会員を知らせる | `useAppMembers()`・`<NoAccessBadge>` | [§8.8](catalog/patterns.md#88-利用権のない会員の表示) |
| 確認・短い入力を求める | `confirmDialog()`・`inputDialog()`・`formDialog()` | [§3.9](catalog/classes.md#39-ダイアログ) |
| 結果・誤りを知らせる | `toast()`・`.message-box` | [§8.5](catalog/patterns.md#85-知らせの使い分け) |
| 状態・分類を表示する | `<Badge>`・`.status-dot`・`.tag` | [§3.6](catalog/classes.md#36-状態の表示) |
| 1件もないときの表示 | `.empty-state` | [§8.4](catalog/patterns.md#84-空の状態) |
| ファイルを受け取る | `<FileDrop>` | [§8.7](catalog/patterns.md#87-ファイルのアップロード取り込み) |
| アイコンを置く | Lucide の SVG を複製 | [§3.12](catalog/icons.md#312-アイコン) |
| 公開サイト（ホームページ）のページを作成する | `<html data-look="site">` | [§3.10](catalog/site.md#310-公開サイトの見た目data-looksitesitecss) |
| 色・余白・文字の大きさの値を探す | トークン | [§2.1](catalog/tokens.md#21-色)・[§2.2](catalog/tokens.md#22-文字)・[§2.3](catalog/tokens.md#23-余白大きさ角丸線レイアウト) |
| `seeds-ui-check` のエラーを修正する | ルール | [§6](catalog/rules.md#6-ルールseeds-ui-check-が確認する) |
| クラス・部品を追加する | 変更の手順 | [§7](catalog/rules.md#7-変更の手順) |

## 話題から探す

| 文書 | 章 | 内容 |
|---|---|---|
| [原則とアクセシビリティ](catalog/principles.md#1-原則) | §1・§5 | 共通にするものの範囲、値の決め方、見た目と管理画面の枠の選び方、アクセシビリティ |
| [デザイントークン](catalog/tokens.md#2-デザイントークン) | §2 | 色・文字・余白・角丸・線・レイアウトの値と、使う場面 |
| [クラス（部品カタログ）](catalog/classes.md#3-クラス部品カタログ) | §3.0〜§3.9 | ヘッダー・レイアウト・ボタン・フォーム・ナビゲーション・表・状態の表示・文書・補助クラス・ダイアログ |
| [公開サイトの見た目](catalog/site.md#310-公開サイトの見た目data-looksitesitecss) | §3.10 | ホームページだけで使う見た目（`data-look="site"`）と部品 |
| [管理コンソールの枠](catalog/console.md#311-管理コンソールconsolecss) | §3.11 | 上のヘッダー・左のメニュー・サービスの切り替えのクラスと決めごと |
| [アイコン](catalog/icons.md#312-アイコン) | §3.12 | Lucide の取り込み方・ライセンス・意味ごとの使い分け |
| [React の部品と画面の型](catalog/components.md#4-react-の部品と画面の型) | §4 | 部品と props の一覧、画面の型ごとのコードの例 |
| [ルールと変更の手順](catalog/rules.md#6-ルールseeds-ui-check-が確認する) | §6・§7 | `seeds-ui-check` が確認すること、共通 UI を変更するときの手順 |
| [画面の組み方の決めごと](catalog/patterns.md#8-画面の組み方の決めごと) | §8 | 一覧・検索・フォーム・空の状態・知らせ・文言・ファイル・利用権の表示 |

## 章番号から探す

コードのコメントやほかのリポジトリの「`docs/catalog.md` §N」は、この番号を指す。

- [1. 原則](catalog/principles.md#1-原則)
- [2. デザイントークン](catalog/tokens.md#2-デザイントークン)
  - [2.1 色](catalog/tokens.md#21-色)
  - [2.2 文字](catalog/tokens.md#22-文字)
  - [2.3 余白・大きさ・角丸・線・レイアウト](catalog/tokens.md#23-余白大きさ角丸線レイアウト)
- [3. クラス（部品カタログ）](catalog/classes.md#3-クラス部品カタログ)
  - [3.0 アプリの枠（ヘッダー）](catalog/classes.md#30-アプリの枠ヘッダー)
  - [3.1 レイアウト](catalog/classes.md#31-レイアウト)
  - [3.2 ボタン・リンク](catalog/classes.md#32-ボタンリンク)
  - [3.3 フォーム](catalog/classes.md#33-フォーム)
  - [3.4 ナビゲーション](catalog/classes.md#34-ナビゲーション)
  - [3.5 表](catalog/classes.md#35-表)
  - [3.6 状態の表示](catalog/classes.md#36-状態の表示)
  - [3.7 文書（規約へのリンク・お知らせ）](catalog/classes.md#37-文書規約へのリンクお知らせ)
  - [3.8 補助クラス（utilities.css）](catalog/classes.md#38-補助クラスutilitiescss)
  - [3.9 ダイアログ](catalog/classes.md#39-ダイアログ)
  - [3.10 公開サイトの見た目（data-look="site"、site.css）](catalog/site.md#310-公開サイトの見た目data-looksitesitecss)
  - [3.11 管理コンソール（console.css）](catalog/console.md#311-管理コンソールconsolecss)
  - [3.12 アイコン](catalog/icons.md#312-アイコン)
- [4. React の部品と画面の型](catalog/components.md#4-react-の部品と画面の型)
  - [4.1 会員向けのページ](catalog/components.md#41-会員向けのページ)
  - [4.2 管理画面の一覧](catalog/components.md#42-管理画面の一覧)
  - [4.3 管理画面の詳細](catalog/components.md#43-管理画面の詳細)
  - [4.4 ダッシュボード](catalog/components.md#44-ダッシュボード)
  - [4.5 フォーム](catalog/components.md#45-フォーム)
  - [4.6 管理コンソール](catalog/components.md#46-管理コンソール)
- [5. アクセシビリティ](catalog/principles.md#5-アクセシビリティ)
- [6. ルール（seeds-ui-check が確認する）](catalog/rules.md#6-ルールseeds-ui-check-が確認する)
- [7. 変更の手順](catalog/rules.md#7-変更の手順)
- [8. 画面の組み方の決めごと](catalog/patterns.md#8-画面の組み方の決めごと)
  - [8.1 一覧（コレクション）の画面](catalog/patterns.md#81-一覧コレクションの画面)
  - [8.2 検索と絞り込み](catalog/patterns.md#82-検索と絞り込み)
  - [8.3 フォーム](catalog/patterns.md#83-フォーム)
  - [8.4 空の状態](catalog/patterns.md#84-空の状態)
  - [8.5 知らせの使い分け](catalog/patterns.md#85-知らせの使い分け)
  - [8.6 文言](catalog/patterns.md#86-文言)
  - [8.7 ファイルのアップロード・取り込み](catalog/patterns.md#87-ファイルのアップロード取り込み)
  - [8.8 利用権のない会員の表示](catalog/patterns.md#88-利用権のない会員の表示)
