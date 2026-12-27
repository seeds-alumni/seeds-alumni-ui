export type TabItem = {
    href: string;
    label: string;
    active?: boolean;
};
/**
 * タブ（nav.tabs）。行き先はリンクで、ハッシュ（#/users）でもページでもよい。
 * 文字と下線で現在地を示す。main の最初に置くと、下の線が画面の左右いっぱいに伸びる（css/components.css）
 */
export declare function Tabs({ items, label }: {
    items: TabItem[];
    label?: string;
}): import("react").JSX.Element;
