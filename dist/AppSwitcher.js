import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * 管理画面のヘッダーの左端（ロゴの左）に置く、サービスの切り替え（docs/catalog.md §3.11）。
 * 9つの点のボタンを押すと、サービスのアイコンを3列に並べたメニューが開く。<ConsoleShell apps> に渡すと置かれる。
 * 素の HTML は demo/console.html のマークアップ（開閉は js/console.js のドロップダウン）
 */
export function AppSwitcher({ apps, label = 'SEEDS同窓会のサービス' }) {
    return (_jsxs("details", { className: "dropdown app-switcher", children: [_jsx("summary", { className: "app-switcher-button", "aria-label": "\u30B5\u30FC\u30D3\u30B9\u306E\u5207\u308A\u66FF\u3048", children: _jsx("span", { className: "app-switcher-dots", "aria-hidden": "true" }) }), _jsxs("div", { className: "dropdown-menu app-switcher-menu", children: [label != null && _jsx("p", { className: "dropdown-label", children: label }), _jsx("ul", { className: "app-switcher-grid", children: apps.map((a, n) => (_jsx("li", { children: _jsxs("a", { className: "app-switcher-item", href: a.href, "aria-current": a.current ? 'page' : undefined, children: [_jsx("span", { className: "app-switcher-icon", "aria-hidden": "true", children: a.icon ?? (a.mark ?? (typeof a.label === 'string' ? a.label.replace(/^SEEDS-?/, '').slice(0, 1) : '')) }), _jsx("span", { className: "app-switcher-name", children: a.label })] }) }, n))) })] })] }));
}
