/**
 * ドロップダウン（details.dropdown）を閉じる動作。外側を押す・Esc・メニューの中のリンクやボタンを押すと閉じる。
 * <AppShell>・<ConsoleShell> が使うので、画面では書かない（どちらも使わない画面の枠で1回呼ぶ）。素の HTML は js/console.js
 */
export declare function useDropdownDismiss(): void;
