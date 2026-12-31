/*
 * 管理コンソールの枠とドロップダウン（ヘッダーのログイン中の人 .account を含む）の動作（素の HTML 向け）。@seeds-alumni/ui。React では <ConsoleShell>・<AppShell> が同じことをする
 *
 * 使い方：<script src="https://ui.seeds-alumni.jp/v2/console.js" defer></script>（マークアップは demo/console.html）
 *   - 左のメニュー：.console-header の <button class="nav-toggle" aria-controls="（.console-sidebar の id）"> を押すと、
 *     狭い画面（980px 以下）で .console-sidebar に .open を付けて引き出す。Esc・幕（.console-scrim）・メニューの中のリンクで閉じる
 *   - 全体の検索：⌘K / Ctrl+K で .console-search の入力欄へ移る
 *   - ドロップダウン（details.dropdown）：外側を押す・Esc・メニューの中のリンクやボタンを押すと閉じる。1つ開くと、他は閉じる。
 *     開いたメニューは画面の左右に収める
 */
(() => {
  /** 画面の端とメニューの間に残す幅（px） */
  const EDGE = 8;
  /** 開いたメニューを画面の左右に収める。はみ出す分だけ横にずらし、画面より長い選択肢は折り返す（src/dropdown.ts の fit と同じ） */
  const fit = (d) => {
    const menu = d.querySelector(':scope > .dropdown-menu');
    if (!menu || !d.open) return;
    menu.style.translate = '';
    menu.removeAttribute('data-wrap');
    if (menu.scrollWidth > menu.clientWidth) menu.setAttribute('data-wrap', '');
    const { left, right } = menu.getBoundingClientRect();
    const over = right - (document.documentElement.clientWidth - EDGE);
    const shift = over > 0 ? -Math.min(over, left - EDGE) : Math.max(0, EDGE - left);
    if (shift) menu.style.translate = `${shift}px`;
  };

  const setupDropdowns = () => {
    const fitAll = () => document.querySelectorAll('details.dropdown[open]').forEach(fit);
    fitAll();
    // toggle は伝わらない（bubble しない）ので、capture で受け取る
    document.addEventListener('toggle', (e) => { if (e.target.matches?.('details.dropdown')) fit(e.target); }, true);
    window.addEventListener('resize', fitAll);
    document.addEventListener('click', (e) => {
      for (const d of document.querySelectorAll('details.dropdown[open]')) {
        const inside = d.contains(e.target);
        // 外側を押した、またはメニューの中のリンク・ボタンを押した（チェックボックスの label は開いたまま）
        if (!inside || e.target.closest('.dropdown-menu a[href], .dropdown-menu button')) d.open = false;
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      for (const d of document.querySelectorAll('details.dropdown[open]')) {
        d.open = false;
        d.querySelector('summary')?.focus();
      }
    });
  };

  const setupConsole = () => {
    const button = document.querySelector('.console-header button.nav-toggle[aria-controls]');
    const sidebar = button && document.getElementById(button.getAttribute('aria-controls'));
    const scrim = document.querySelector('.console-scrim');
    const main = document.querySelector('.console-main');
    if (button && sidebar) {
      const isOpen = () => button.getAttribute('aria-expanded') === 'true';
      const set = (open, focusBack) => {
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
        sidebar.classList.toggle('open', open);
        if (scrim) scrim.hidden = !open;
        if (main) main.inert = open;
        if (open) sidebar.querySelector('a[aria-current="page"], a')?.focus();
        else if (focusBack) button.focus();
      };
      set(false, false);
      button.addEventListener('click', () => set(!isOpen(), false));
      scrim?.addEventListener('click', () => set(false, true));
      sidebar.addEventListener('click', (e) => { if (isOpen() && e.target.closest('a[href]')) set(false, false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) set(false, true); });
      window.addEventListener('resize', () => { if (isOpen() && !button.offsetParent) set(false, false); });
      window.addEventListener('pageshow', (e) => { if (e.persisted && isOpen()) set(false, false); });
    }
    // ショートカットの案内（kbd.kbd[data-shortcut]）を OS に合わせる：Mac・iPhone・iPad は「⌘K」、それ以外は「Ctrl K」（React の shortcutLabel() と同じ）
    const ua = navigator.userAgentData?.platform || navigator.platform || navigator.userAgent;
    const apple = /Mac|iPhone|iPad|iPod/i.test(ua);
    for (const k of document.querySelectorAll('kbd.kbd[data-shortcut]')) k.textContent = apple ? `⌘${k.dataset.shortcut}` : `Ctrl ${k.dataset.shortcut}`;
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const input = document.querySelector('.console-search input');
        if (input && input.offsetParent) { e.preventDefault(); input.focus(); input.select(); }
      }
    });
  };

  const setup = () => { setupDropdowns(); setupConsole(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
