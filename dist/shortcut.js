import { jsx as _jsx } from "react/jsx-runtime";
/** Apple の OS（macOS・iOS・iPadOS）か。サーバーでの描画（navigator がない）は false */
export function isApplePlatform() {
    if (typeof navigator === 'undefined')
        return false;
    const n = navigator;
    return /Mac|iPhone|iPad|iPod/i.test(n.userAgentData?.platform || n.platform || n.userAgent);
}
/** ショートカットの表示の文字（Mac は「⌘K」、それ以外は「Ctrl K」）。key は大文字の1文字（K・S など） */
export function shortcutLabel(key, apple = isApplePlatform()) {
    return apple ? `⌘${key}` : `Ctrl ${key}`;
}
/** ショートカットの案内（kbd.kbd）。全体の検索の欄（.search-field）の右端に置く：<ShortcutKey k="K" /> */
export function ShortcutKey({ k }) {
    return _jsx("kbd", { className: "kbd", children: shortcutLabel(k) });
}
