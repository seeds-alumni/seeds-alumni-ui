import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
/**
 * <AppHeader>・<ConsoleShell> のヘッダーで共通の部品（index.ts から export しない）。
 * マークアップは docs/usage.md の素の HTML と同じにする
 */
/** 左上のサイト名（ロゴの画像か「S」の四角＋サイト名） */
export function Brand({ title, href, mark, logoSrc }) {
    return (_jsxs("a", { className: "brand", href: href, children: [logoSrc ? _jsx("img", { className: "brand-mark", src: logoSrc, alt: "", height: 32 }) : _jsx("span", { className: "brand-mark", "aria-hidden": "true", children: mark }), _jsx("span", { className: "brand-name", children: title })] }));
}
/** メニューを開け閉めする3本線のボタン（.nav-toggle） */
export function NavToggle({ buttonRef, controls, open, onToggle }) {
    return (_jsx("button", { ref: buttonRef, type: "button", className: "nav-toggle", "aria-controls": controls, "aria-expanded": open, "aria-label": open ? 'メニューを閉じる' : 'メニューを開く', onClick: onToggle, children: _jsx("span", { className: "nav-toggle-bars", "aria-hidden": "true" }) }));
}
