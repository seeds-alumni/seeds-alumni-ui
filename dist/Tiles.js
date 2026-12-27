import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/** ダッシュボードの数値の一覧（.tiles / .tile）。項目名を左、数値を右にそろえて縦に並べる */
export function Tiles({ items }) {
    return (_jsx("div", { className: "tiles", children: items.map((t, i) => t.href ? (_jsxs("a", { className: "tile", href: t.href, children: [_jsx("span", { className: "tile-value", children: t.value }), _jsx("span", { className: "muted small", children: t.label })] }, i)) : (_jsxs("div", { className: "tile", children: [_jsx("span", { className: "tile-value", children: t.value }), _jsx("span", { className: "muted small", children: t.label })] }, i))) }));
}
