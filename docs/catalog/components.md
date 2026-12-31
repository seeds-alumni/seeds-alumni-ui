# React の部品と画面の型

共通 UI のカタログの一部（§4）。ほかの章と早見表は [カタログの目次](../catalog.md) にある。

## 4. React の部品と画面の型

`import { AppShell, Card, ListLayout, … } from '@seeds-alumni/ui'`。部品は**画面の骨組み**だけで、中身（`dl`・`table`・ボタン）は §3 のクラスで組む。Storybook に部品ごとの見本、デモに画面の型の見本がある。

| 部品 | 出力する要素 | 使う場面 |
|---|---|---|
| `<AppShell title href wide? narrow? envLabel? actions? tabs?>` | ヘッダー＋`main`＋`<DialogHost>` | 画面の一番外側。会員向けは幅 1040px（`narrow` で 640px）、`wide` で管理画面の 1200px。`tabs` で上にタブ。`actions` には `<AccountMenu>` |
| `<AccountMenu name memberNumber? role?>` | `details.dropdown.account` | ヘッダーの右のログイン中の人（§3.0）。`role` は下の段のロール名。中身（`children`）はメニューの項目（`a`・`button`・`hr`）。`<AppShell>`・`<ConsoleShell>` のどちらでも同じ形。`accountLabel(name, memberNumber)` で「氏名（会員番号）」の文字だけを作成できる |
| `<ConsoleShell title href nav label? envLabel? mark? logoSrc? apps? search? actions? navFooter?>` | `.console`（ヘッダー＋左のメニュー＋`main.console-main`）＋`<DialogHost>`・`<ToastHost>` | 管理コンソールの一番外側（§3.11）。props は表の下 |
| `<ShortcutKey k>` | `kbd.kbd` | キーの案内（§3.2 の `.kbd`。1.14.0 以降）。表示は OS に合わせる。`shortcutLabel(key)` は文字だけ、`isApplePlatform()` は判定だけ |
| `<AppSwitcher apps label?>` | `details.dropdown.app-switcher` | 管理画面のサービスの切り替え（§3.11）。`apps` は `{ label, href, icon?, mark?, current? }[]`。`<ConsoleShell apps>` が置くので、直接使うのは `<ConsoleShell>` を使わない管理画面だけ |
| `serviceApps(current, access, icons, hostname?)` | （`<AppSwitcher>`・`<ConsoleShell apps>` に渡す配列） | サービスの切り替えに並べる一覧（§3.11。1.13.0 以降）。並べるサービス・名前・順番・行き先・表示する相手は、共通 UI の `SERVICE_APPS` で決まる。引数は表の下 |
| `<PageHeader breadcrumb? title count? description? actions?>` | `.headline` | 管理コンソールの各画面の一番上（パンくず → 題名＋件数・説明、右に画面全体の操作） |
| `<CollectionLayout views? filters? search? onSearch? applied? selection? summary? tools? notice? empty? pager?>` | `.toolbar`（`.segmented`・`form.toolbar-group`）＋`.filter-tags`＋`.table-card` | 管理コンソールの一覧（§4.6・§8.1）。`views` は `{ label, count?, href?, onSelect?, active? }[]`、`selection` は `{ count, actions?, onClear }`（選択しているあいだ表の上の帯が一括操作に変わる）、`empty` を渡すと表の代わりに表示する |
| `useSelection(keys)` | — | 一覧で行を選択する状態。`allProps`（見出しのチェックボックス。一部だけなら「−」）・`rowProps(key, label)`・`count`・`selected`・`clear()`。表示中の行が変わったら選択を解除する（§8.1） |
| `rowClick(open)` | — | 行全体を押して詳細へ（`<tr className="clickable" onClick={rowClick(() => …)}>`）。行の中のリンク・ボタン・チェックボックスを押したときと、文字を選択しているときは進まない |
| `toast(message, { kind? })` / `<ToastHost>` | `.toast-region` | 短い知らせ（§8.5）。`<AppShell>`・`<ConsoleShell>` が `<ToastHost>` を置く |
| `useDropdownDismiss()` | — | ドロップダウン（`details.dropdown`）を外を押す・Esc で閉じる。`<AppShell>`・`<ConsoleShell>` が呼ぶので、どちらも使わない画面の枠でだけ呼ぶ |
| `<AppHeader title href label? apps? wide? envLabel? mark? logoSrc? nav? navFooter?>` | `.app-header`（`nav` があれば `.header-nav` とハンバーガーメニュー） | `<AppShell>` を使えないときだけ直接使う。`nav`（`{ label, href, active?, current?, children? }` の配列）を渡すと、広い画面では横に並べ、980px 以下ではハンバーガーメニューにする。`navFooter` はメニューの下の操作（ログインのボタンなど）。`<AppShell>` にも同じ props を渡せる |
| `<Tabs items>` | `nav.tabs` | 画面の切り替え（`{ href, label, active }`） |
| `<Card title? level? actions? tone?>` | `section` | 1つの目的ごとに1枚。見出しの右に `actions`（バッジ・リンク）。`tone="warn"` で注意のカード |
| `<ListLayout title actions? filters? onSearch? summary? tools? notice? pager?>` | カード＋`form.filters`＋`.table-wrap`＋`<Pager>` | 一覧の画面（検索 → 件数と操作 → 表 → ページ送り）。`actions` は見出しの右の操作（「新しく追加」など）、`tools` は表の右上の小さい操作。タブの枠（`<AppShell wide tabs>`）の管理画面で使う。管理コンソールでは `<CollectionLayout>` |
| `<DetailLayout back title status summary>` | `.back-link`＋基本情報のカード＋続くカード | 詳細の画面。続く操作は `<Card level={3}>` を並べ、取り消せない操作は最後 |
| `<Tiles items>` | `.tiles` / `.tile` | ダッシュボードの数値（`href` があれば一覧へのリンク） |
| `<Field label optional? hint? error? as?>` | `.form-field` | フォームの1項目（`.form` の中に並べる） |
| `<LoginPanel title? level? methods? action? returnTo? labels? error?>` | `section`（`.choice` の `.stack`＋メールアドレスの `form.form`） | ログインの入口（§4.1。1.12.0 以降）。**すべてのサービスで同じ形**にする。props は表の下 |
| `<FileDrop label dropLabel accept inputAccept multiple? camera? disabled? disabledMessage? busy? selected? hint? rejectHint compact? icons? onFiles>` | `.file-drop-wrap`（`.file-drop`） | ファイルのドロップ領域（§8.7）。ドラッグ＆ドロップか「ファイルを選択」でファイルを受け取る。props は表の下 |
| `useFileDrop({ accept, onFiles, disabled? })` | — | 表の行など、ほかの要素でドロップを受けるとき。`{ over, invalid, props }` を返し、`props` を要素に付ける（`over` で行の色を変更する） |
| `usePreventFileNavigation()` | — | ドロップを受け付ける画面で1回呼ぶ。領域の外にファイルを落としたとき、ブラウザがファイルを開いて入力中の内容が消えないようにする |
| `<Badge kind>` | `.badge` | 状態（`ok` / `warn` / `ng` / `none`）。必ず文字を入れる |
| `<AddPanel label icon? disabled?>` | `.add-panel` | 追加の欄の開閉（§8.3。2.2.0 以降）。中身は関数で渡す：`{(close) => <form className="form box">…</form>}`。「キャンセル」と、追加できたときに `close()` を呼ぶ |
| `useAppMembers(url, { enabled?, roles? })` / `<NoAccessBadge>` | `.badge.warn` | 追加した会員にアプリの利用権がないことの表示（§8.8。2.2.0 以降）。`lacks(user_id)` が true の行の氏名の後に `<NoAccessBadge>` を置く。`reload()` で読み直す |
| `<Pager total page pageSize onPage>` | `.pager` | ページ送り（`<ListLayout pager>` が置く） |
| `confirmDialog()` / `inputDialog()` / `formDialog()` / `<DialogHost>` | `.dialog` | 確認・1項目の入力・複数の項目の入力（§3.9） |
| `<ThemeToggle>` / `<EnvBadge label>` | `.theme-toggle` / `.env-badge` | `<AppHeader>` が置く |
| `currentTheme()` / `setTheme()` / `THEME_RESTORE_SCRIPT` | — | 表示の切り替えを自前で作成するとき、`<head>` のちらつき防止 |

props の多い部品：

- **`<ConsoleShell>`**
  - `nav`：左のメニュー。まとまりの配列 `{ label?, items: { label, href, icon?, current?, count? }[] }[]`
  - `apps`：渡すと、ロゴの左に `<AppSwitcher>` を置く
  - `search`：ヘッダーの中央の `.search-field`
  - `actions`：ヘッダーの右（`.icon-button`・ログイン中の人の `<AccountMenu>`）
- **`serviceApps()`**
  - `access`：SEEDS-ID の Member API の値から `{ apps, seedsIdAdmin }` を渡す
  - `icons`：各アプリが Lucide から複製したアイコン（`Record<ServiceKey, ReactNode>`）。サービスが増えると、型の確認でアイコンの不足が分かる
  - 戻り値：表示するサービスが1つなら空の配列
- **`<LoginPanel>`**
  - 表示するもの：「パスワードは不要です。」、Google などの `.choice`、メールアドレスの入力欄と「メールアドレスでログイン」
  - `action`（既定 `/auth/login`）：ログインを始める URL。`method`・`return_to`・`login_hint` を付けて開く。入力したメールアドレスは `login_hint` で IdP に渡す
  - `children`：方法の上の短い説明
  - `level`（既定 1。2.1.2 以降）：見出しの段。ログインだけの画面では画面の題名（h1）になる。ほかに h1 がある画面に置くときは 2
- **`<FileDrop>`**
  - `onFiles`：受け付けるファイルだけを渡す。受け付けないものは、枠の下に理由を表示する
  - `selected`：ファイル名を渡すと「選択した後」の形になる
  - `icons`：`{ drop, invalid, selected, choose, camera }`。共通 UI はアイコンを配布しないので、各アプリの Lucide を渡す（§3.12）

### 4.1 会員向けのページ

```tsx
<AppShell title="SEEDS-ID マイポータル" href="/"
  actions={<AccountMenu name={me.name} memberNumber={me.member_number} role="会員"><button type="button" onClick={logout}>ログアウト</button></AccountMenu>}>
  <Card title="登録情報">
    <dl><dt>会員番号</dt><dd>15001</dd></dl>
    <div className="row mt-md"><button className="button secondary">登録情報を変更</button></div>
  </Card>
</AppShell>
```

- 1つの目的ごとにカードを1枚。サイト名はヘッダーにあるので、カードの見出しは h2（`level` の既定）
- 本文は PC で 1040px まで広がる。短いカードが並ぶページは `.grid2` で2列にする（狭い画面では1列）。ログイン・申請など1つのことだけをするページは `<AppShell narrow>`
- ヘッダーの右は `<AccountMenu>` だけにし、ほかの画面への入口・ログアウトはその中に入れる（ヘッダーにリンクを並べない）
- 読み込み中は `<p className="muted">読み込み中…</p>`、エラーは `<p className="error">…</p>`

ログインしていない人には、どのサービスでも `<LoginPanel>`（1.12.0 以降）を `<AppShell narrow>` に置く。ボタン1つで IdP の画面に送る形や、方法を選択した後に IdP の画面でメールアドレスを入力する形にしない。

```tsx
<AppShell title="SEEDS-NOTE" href="/" narrow>
  <LoginPanel returnTo="/#/folders/3" error={error && '…'}>
    <p>会員でない方は、招待のメールを受信したメールアドレスでログインしてください。</p>
  </LoginPanel>
</AppShell>
```

### 4.2 管理画面の一覧

```tsx
<ListLayout
  title="会員"
  filters={<><input aria-label="検索" placeholder="氏名・会員番号" value={q} onChange={(e) => setQ(e.target.value)} /><button className="button">検索</button></>}
  onSearch={search}
  summary={`${total} 件`}
  tools={<button className="button small-btn">CSV をダウンロード</button>}
  pager={{ total, page, pageSize, onPage: setPage }}
>
  <table>
    <thead><tr><th>会員番号</th><th>氏名</th><th>状態</th></tr></thead>
    <tbody>
      {rows.map((u) => (
        <tr key={u.id} className="clickable" onClick={() => (location.hash = `#/users/${u.id}`)}>
          <td className="nowrap">{u.number}</td><td className="nowrap"><a href={`#/users/${u.id}`}>{u.name}</a></td><td><Badge kind="ok">利用中</Badge></td>
        </tr>
      ))}
    </tbody>
  </table>
</ListLayout>
```

### 4.3 管理画面の詳細

```tsx
<DetailLayout back={{ href: '#/users', label: '会員一覧' }} title="15001：山田 太郎" status={<Badge kind="ok">利用中</Badge>} summary={<dl>…</dl>}>
  <Card title="所属・役割" level={3}>…</Card>
  <Card title="例外的な操作" level={3}>…<button className="button danger inline">停止</button></Card>
</DetailLayout>
```

### 4.4 ダッシュボード

```tsx
<Tiles items={[{ label: '審査待ちの申請', value: 3, href: '#/applications' }, { label: '送信に失敗したメール', value: 0 }]} />
```

### 4.5 フォーム

```tsx
<form className="form" onSubmit={submit}>
  <Field label="氏名"><input required value={name} onChange={(e) => setName(e.target.value)} /></Field>
  <Field label="現在の所属" optional hint="登録後もマイポータルで変更できます。" error={errors.affiliation}><input … /></Field>
  <button className="button primary">申請</button>
</form>
```

### 4.6 管理コンソール

```tsx
<ConsoleShell
  title="SEEDS-ID" label="会員管理システム" href="#/" envLabel={envLabel}
  apps={[
    { label: '会員管理システム', href: '/admin', icon: <IdCardIcon />, current: true },
    { label: 'イベント管理画面', href: EVENTS_ADMIN_URL, icon: <CalendarDaysIcon /> },
  ]}
  nav={[
    { items: [{ label: 'ダッシュボード', href: '#/', icon: <DashboardIcon />, current: route === '' }] },
    { label: '会員管理', items: [
      { label: '会員', href: '#/members', icon: <UsersIcon />, current: route === 'members' },
      { label: '申請審査', href: '#/applications', icon: <InboxIcon />, count: 3 },
    ] },
  ]}
  search={<span className="search-field"><input type="search" aria-label="設定・会員を検索" placeholder="設定・会員を検索" /><ShortcutKey k="K" /></span>}
  actions={<AccountMenu name="管理 太郎" memberNumber={15100} role="管理者"><a href="/">マイポータル</a><hr /><button type="button" onClick={logout}>ログアウト</button></AccountMenu>}
>
  <PageHeader breadcrumb={[{ label: '会員管理', href: '#/members' }, { label: '会員' }]} title="会員" count={total}
    description="会員と、ログイン・利用の状態を管理します。"
    actions={<><button className="button secondary">CSV をダウンロード</button><button className="button primary inline">会員を招待</button></>} />
  <CollectionLayout
    views={[{ label: 'すべて', count: total, active: view === 'all', onSelect: () => setView('all') }, …]}
    filters={<details className="dropdown"><summary className="button ghost has-caret">期</summary><div className="dropdown-menu">…label.check…</div></details>}
    search={<span className="search-field"><input type="search" aria-label="会員を検索" value={q} onChange={…} /></span>}
    onSearch={search}
    applied={filtering && <>…<button className="filter-tag" …>期：1期</button><button className="link" onClick={clearAll}>すべて解除</button></>}
    selection={{ count: sel.count, onClear: sel.clear, actions: <button className="button small-btn" onClick={suspend}>停止</button> }}
    summary={`${rows.length} 件`}
    empty={rows.length === 0 ? <div className="empty-state">…</div> : undefined}
    pager={{ total, page, pageSize, onPage: setPage }}
  >
    <table>
      <thead><tr>
        <th className="check-cell"><input type="checkbox" {...sel.allProps} /></th>
        <th aria-sort={sortOf('name')}><button type="button" className="sort" onClick={…}>氏名</button></th>
        <th>状態</th>
      </tr></thead>
      <tbody>{rows.map((r) => (
        <tr key={r.id} className={sel.isSelected(r.id) ? 'clickable selected' : 'clickable'} onClick={rowClick(() => open(r.id))}>
          <td className="check-cell"><input type="checkbox" {...sel.rowProps(r.id, `${r.name}を選択`)} /></td>
          <td><a className="person" href={`#/members/${r.id}`}><span className="avatar" aria-hidden="true">{r.name[0]}</span><span className="person-text"><span className="person-name">{r.name}</span><span className="person-sub">{r.email}</span></span></a></td>
          <td><span className={`status-dot ${r.status}`}>{label[r.status]}</span></td>
        </tr>
      ))}</tbody>
    </table>
  </CollectionLayout>
</ConsoleShell>
```

- 設定の画面は `<PageHeader>` の下に `<Card>` を並べ、中を `form.form.aligned` と `.form-actions` で組む（§8.3）
- 詳細の画面は `<PageHeader breadcrumb>` か `<DetailLayout back>` のどちらかにそろえる（アプリの中で混ぜない）
- 見本はデモの `/demo/react#console/members`（React）・`/demo/console`（素の HTML）と、Storybook の「画面の型 → 管理コンソールの一覧」など
