export type TabItem = { href: string; label: string; active?: boolean };

/**
 * タブ（nav.tabs）。行き先はリンクで、ハッシュ（#/users）でもページでもよい。
 * 文字と下線で現在地を示す。main の最初に置くと、下の線が画面の左右いっぱいに伸びる（css/components.css）
 */
export function Tabs({ items, label = '画面の切り替え' }: { items: TabItem[]; label?: string }) {
  return (
    <nav className="tabs" aria-label={label}>
      {items.map((t) => (
        <a key={t.href} href={t.href} className={t.active ? 'active' : undefined} aria-current={t.active ? 'page' : undefined}>
          {t.label}
        </a>
      ))}
    </nav>
  );
}
