import { jsx as _jsx } from "react/jsx-runtime";
/**
 * タブ（nav.tabs）。行き先はリンクで、ハッシュ（#/users）でもページでもよい。
 * 文字と下線で現在地を示す。main の最初に置くと、下の線が画面の左右いっぱいに伸びる（css/components.css）
 */
export function Tabs({ items, label = '画面の切り替え' }) {
    return (_jsx("nav", { className: "tabs", "aria-label": label, children: items.map((t) => (_jsx("a", { href: t.href, className: t.active ? 'active' : undefined, "aria-current": t.active ? 'page' : undefined, children: t.label }, t.href))) }));
}
