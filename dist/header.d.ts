import type { Ref } from 'react';
/**
 * <AppHeader>・<ConsoleShell> のヘッダーで共通の部品（index.ts から export しない）。
 * マークアップは docs/usage.md の素の HTML と同じにする
 */
/** 左上のサイト名（ロゴの画像か「S」の四角＋サイト名） */
export declare function Brand({ title, href, mark, logoSrc }: {
    title: string;
    href: string;
    mark: string;
    logoSrc?: string;
}): import("react").JSX.Element;
/** メニューを開け閉めする3本線のボタン（.nav-toggle） */
export declare function NavToggle({ buttonRef, controls, open, onToggle }: {
    buttonRef: Ref<HTMLButtonElement>;
    controls: string;
    open: boolean;
    onToggle: () => void;
}): import("react").JSX.Element;
