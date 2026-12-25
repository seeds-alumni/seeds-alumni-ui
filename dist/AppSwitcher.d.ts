import type { ReactNode } from 'react';
export type AppSwitcherItem = {
    /** サービスの名前（docs/writing.md §6.1。例：「会員管理システム」「イベント管理画面」「会計システム」） */
    label: ReactNode;
    /** 行き先（各サービスの管理画面のトップ） */
    href: string;
    /** アイコン（Lucide から複製した SVG。stroke="currentColor"。docs/catalog.md §3.12）。無ければ mark の文字を四角に入れる */
    icon?: ReactNode;
    /** アイコンが無いときに四角に入れる文字（既定は label の最初の1文字） */
    mark?: string;
    /** いまのサービス（淡いブランド色の地。aria-current="page"） */
    current?: boolean;
};
export type AppSwitcherProps = {
    /** 切り替え先のサービス（いまのサービスも含める） */
    apps: AppSwitcherItem[];
    /** メニューの一番上の小さい見出し（既定は「SEEDS同窓会のサービス」。null で表示しない） */
    label?: ReactNode;
};
/**
 * 管理画面のヘッダーの左端（ロゴの左）に置く、サービスの切り替え（docs/catalog.md §3.11）。
 * 9つの点のボタンを押すと、サービスのアイコンを3列に並べたメニューが開く。<ConsoleShell apps> に渡すと置かれる。
 * 素の HTML は demo/console.html のマークアップ（開閉は js/console.js のドロップダウン）
 */
export declare function AppSwitcher({ apps, label }: AppSwitcherProps): import("react").JSX.Element;
