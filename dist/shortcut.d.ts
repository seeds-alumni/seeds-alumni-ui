/**
 * キーボードのショートカットの表示（docs/catalog.md §3.2 の .kbd、1.14.0）。
 * 表示は OS に合わせる：Mac・iPhone・iPad は「⌘K」、それ以外は「Ctrl K」。押したときの判定は metaKey と ctrlKey の両方を受ける（<ConsoleShell> の ⌘K と同じ）。
 * 素の HTML は <kbd class="kbd" data-shortcut="K">Ctrl K</kbd> と書くと、js/console.js が Mac では「⌘K」に書き換える
 */
/** Apple の OS（macOS・iOS・iPadOS）か。サーバーでの描画（navigator がない）は false */
export declare function isApplePlatform(): boolean;
/** ショートカットの表示の文字（Mac は「⌘K」、それ以外は「Ctrl K」）。key は大文字の1文字（K・S など） */
export declare function shortcutLabel(key: string, apple?: boolean): string;
/** ショートカットの案内（kbd.kbd）。全体の検索の欄（.search-field）の右端に置く：<ShortcutKey k="K" /> */
export declare function ShortcutKey({ k }: {
    k: string;
}): import("react").JSX.Element;
