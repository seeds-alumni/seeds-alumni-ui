import { type ReactNode } from 'react';
import { type AppSwitcherItem } from './AppSwitcher';
export type NavItem = {
    label: ReactNode;
    href: string;
    /** いまいるセクション（このページか、この下のページを開いている）。緑の下線。ハンバーガーメニューでは最初から開いた状態にする */
    active?: boolean;
    /** このページそのものを開いている（aria-current="page"） */
    current?: boolean;
    /** 下のページ（2段目）。ハンバーガーメニューでは、さらに下の段（3段目）まで字下げして並べる */
    children?: NavItem[];
};
export type AppHeaderProps = {
    /** サイト名（例：「SEEDS-ID マイポータル」。サービスの名前は docs/writing.md §6.1） */
    title: string;
    /** サイト名を押したときの行き先（トップ） */
    href: string;
    /** サイト名の右の画面の名前（例：「マイポータル」）。<ConsoleShell label> と同じ形で表示する。狭い画面では隠す */
    label?: ReactNode;
    /** ロゴの左のサービスの切り替え（<AppSwitcher>）。<ConsoleShell apps> と同じ。<AppShell> の中で使う */
    apps?: AppSwitcherItem[];
    /** 管理画面など、本文の幅の広い画面（main.wide）。ヘッダーは wide に関係なく画面いっぱいに広がる（公開サイトは本文とそろえる） */
    wide?: boolean;
    /** 環境名（本番以外だけ渡す）。サイト名の右に表示する */
    envLabel?: string | null;
    /** 左上の四角に入れる文字（既定は S）。logoSrc を渡したときは使わない */
    mark?: string;
    /**
     * 左上に表示するロゴの画像（例：'/brand/seeds-logo.svg'）。渡すと「S」の四角の代わりに、高さ 32px・白い地で表示する（幅は縦横比に任せる）。
     * ロゴはこのライブラリに含めない決まりなので、画像は各アプリに置く
     */
    logoSrc?: string;
    /**
     * サイトのメニュー（ページがいくつもあるサイト）。広い画面ではヘッダーに横に並べ（.header-nav）、
     * 980px 以下ではハンバーガーメニュー（.nav-toggle・.nav-screen）にする。表示の切り替えはメニューの中に移る
     */
    nav?: NavItem[];
    /** ハンバーガーメニューの下に表示する操作（ログインのボタンなど） */
    navFooter?: ReactNode;
    /** 右側の操作（ログイン中の人は <AccountMenu>。ログアウト・他の画面へのリンクはその中に入れる）。表示の切り替えは自動で右端に付く */
    children?: ReactNode;
};
/** 画面上部に固定するヘッダー（.app-header）。素の HTML で同じものを作成するときは docs/usage.md のマークアップを使う */
export declare function AppHeader({ title, href, label, apps, wide, envLabel, mark, logoSrc, nav, navFooter, children }: AppHeaderProps): import("react").JSX.Element;
