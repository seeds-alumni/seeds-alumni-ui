/**
 * キーボードのショートカットの表示（docs/catalog.md §3.2 の .kbd、1.14.0）。
 * 表示は OS に合わせる：Mac・iPhone・iPad は「⌘K」、それ以外は「Ctrl K」。押したときの判定は metaKey と ctrlKey の両方を受ける（<ConsoleShell> の ⌘K と同じ）。
 * 素の HTML は <kbd class="kbd" data-shortcut="K">Ctrl K</kbd> と書くと、js/console.js が Mac では「⌘K」に書き換える
 */

type NavigatorWithUAData = Navigator & { userAgentData?: { platform?: string } };

/** Apple の OS（macOS・iOS・iPadOS）か。サーバーでの描画（navigator がない）は false */
export function isApplePlatform(): boolean {
  if (typeof navigator === 'undefined') return false;
  const n = navigator as NavigatorWithUAData;
  return /Mac|iPhone|iPad|iPod/i.test(n.userAgentData?.platform || n.platform || n.userAgent);
}

/** ショートカットの表示の文字（Mac は「⌘K」、それ以外は「Ctrl K」）。key は大文字の1文字（K・S など） */
export function shortcutLabel(key: string, apple: boolean = isApplePlatform()): string {
  return apple ? `⌘${key}` : `Ctrl ${key}`;
}

/** ショートカットの案内（kbd.kbd）。全体の検索の欄（.search-field）の右端に置く：<ShortcutKey k="K" /> */
export function ShortcutKey({ k }: { k: string }) {
  return <kbd className="kbd">{shortcutLabel(k)}</kbd>;
}
