import type { ReactNode } from 'react';
export type TileItem = {
    label: ReactNode;
    value: ReactNode;
    /** あれば一覧へのリンクになる */
    href?: string;
};
/** ダッシュボードの数値の一覧（.tiles / .tile）。項目名を左、数値を右にそろえて縦に並べる */
export declare function Tiles({ items }: {
    items: TileItem[];
}): import("react").JSX.Element;
