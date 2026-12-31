# 文書の目次

共通 UI（`@seeds-alumni/ui`）の文書を、やりたいことから探すための一覧。

## 最初に読むもの

| あなたの作業 | 最初に読む文書 |
|---|---|
| アプリやサイトの画面を作成する | [usage.md](usage.md)（取り込み方）→ [catalog.md](catalog.md)（部品と組み方の目次） |
| 画面・メールの文言を書く | [writing.md](writing.md)（SEEDS同窓会のすべてのリポジトリの正） |
| 共通 UI を変更・公開する | [カタログの原則](catalog/principles.md) → [ルールと変更の手順](catalog/rules.md) → [deploy.md](deploy.md) |

以下は、すべての文書の一覧。

## 画面を作成する

| やりたいこと | 読む文書 |
|---|---|
| 初めて取り込む・バージョンを上げる | [usage.md（React のアプリ）](usage.md#react-のアプリseeds-alumni-idaas-などvite)・[usage.md（素の HTML のサイト）](usage.md#素の-html-のサイトseeds-totp同窓会のホームページなど) |
| 作成する画面に合う部品を探す | [catalog.md の早見表](catalog.md#早見表) |
| 一覧・検索・フォーム・知らせの組み方を確認する | [catalog/patterns.md](catalog/patterns.md)（§8） |
| React の部品と props、画面の型のコードを確認する | [catalog/components.md](catalog/components.md)（§4） |
| クラスを確認する | [catalog/classes.md](catalog/classes.md)（§3.0〜§3.9） |
| 管理コンソール（左のメニューのある管理画面）を組む | [catalog/console.md](catalog/console.md)（§3.11） |
| 公開サイト（ホームページ）のページを組む | [catalog/site.md](catalog/site.md)（§3.10） |
| アイコンを選択する・複製する | [catalog/icons.md](catalog/icons.md)（§3.12） |
| 色・余白・文字の値を確認する | [catalog/tokens.md](catalog/tokens.md)（§2） |
| CI の `seeds-ui-check` のエラーを修正する | [catalog/rules.md §6](catalog/rules.md#6-ルールseeds-ui-check-が確認する) |
| 実際の見た目を確認する | Storybook・デモ（https://ui.seeds-alumni.jp/ ） |

## 文言を書く

| やりたいこと | 読む文書 |
|---|---|
| 書き方を場面から探す | [writing.md の早見表](writing.md#早見表) |
| 話し言葉を書き言葉に修正する・避ける言い方を確認する | [writing.md §2.2](writing.md#22-書き言葉の語)・[§4](writing.md#4-避ける言い方) |
| 操作・サービス・役割・状態の呼び方を確認する | [writing.md §5](writing.md#5-用語の統一操作)・[§6](writing.md#6-用語の統一seeds同窓会) |

## 運用する

| やりたいこと | 読む文書 |
|---|---|
| 共通 UI の新しいバージョンを出す | [deploy.md §2](deploy.md#2-バージョンの出し方) |
| 公開先（Storybook・デモ・CDN）の設定を確認する | [deploy.md §1](deploy.md#1-公開先cloudflare-pages) |
| Dependabot の PR に対応する | [dependencies.md](dependencies.md)（§2） |
| ライブラリのメジャーアップデートをする | [dependencies.md §3](dependencies.md#3-メジャーアップデート手作業) |

## 開発する

| やりたいこと | 読む文書 |
|---|---|
| 共通にするもの・しないものを判断する | [catalog/principles.md §1](catalog/principles.md#1-原則) |
| クラス・トークン・React の部品を追加・変更する | [catalog/rules.md §7](catalog/rules.md#7-変更の手順) |
| クラスを削除する・意味を変更する | [deploy.md §3](deploy.md#3-v2-への移行と次のメジャーバージョンの候補) |
| 用語を追加する | [writing.md §6](writing.md#6-用語の統一seeds同窓会) |

## 決定の理由を調べる

いまの形にした理由と、採用しなかった案は [history.md](history.md) にある。いまの仕様・手順ではない。
