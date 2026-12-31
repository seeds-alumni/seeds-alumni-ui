import { useEffect } from 'react';
/** 画面の端とメニューの間に残す幅（px） */
const EDGE = 8;
/** 開いたメニューを画面の左右に収める。はみ出す分だけ横にずらし、画面より長い選択肢は折り返す（js/console.js の fit と同じ） */
function fit(d) {
    const menu = d.querySelector(':scope > .dropdown-menu');
    if (!menu || !d.open)
        return;
    menu.style.translate = '';
    menu.removeAttribute('data-wrap');
    if (menu.scrollWidth > menu.clientWidth)
        menu.setAttribute('data-wrap', '');
    const { left, right } = menu.getBoundingClientRect();
    const over = right - (document.documentElement.clientWidth - EDGE);
    const shift = over > 0 ? -Math.min(over, left - EDGE) : Math.max(0, EDGE - left);
    if (shift)
        menu.style.translate = `${shift}px`;
}
/**
 * ドロップダウン（details.dropdown）の動作。外側を押す・Esc・メニューの中のリンクやボタンを押すと閉じる。開いたメニューは画面の左右に収める。
 * <AppShell>・<ConsoleShell> が使うので、画面では書かない（どちらも使わない画面の枠で1回呼ぶ）。素の HTML は js/console.js
 */
export function useDropdownDismiss() {
    useEffect(() => {
        const onClick = (e) => {
            const target = e.target;
            for (const d of document.querySelectorAll('details.dropdown[open]')) {
                if (!target || !d.contains(target) || target.closest('.dropdown-menu a[href], .dropdown-menu button'))
                    d.open = false;
            }
        };
        const onKey = (e) => {
            if (e.key !== 'Escape')
                return;
            for (const d of document.querySelectorAll('details.dropdown[open]')) {
                d.open = false;
                d.querySelector('summary')?.focus();
            }
        };
        // toggle は伝わらない（bubble しない）ので、capture で受け取る
        const onToggle = (e) => {
            if (e.target instanceof HTMLDetailsElement && e.target.matches('.dropdown'))
                fit(e.target);
        };
        const fitAll = () => document.querySelectorAll('details.dropdown[open]').forEach(fit);
        fitAll();
        document.addEventListener('toggle', onToggle, true);
        window.addEventListener('resize', fitAll);
        document.addEventListener('click', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('toggle', onToggle, true);
            window.removeEventListener('resize', fitAll);
            document.removeEventListener('click', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, []);
}
