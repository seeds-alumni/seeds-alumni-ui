import type { ReactNode } from 'react';

export type TileItem = {
  label: ReactNode;
  value: ReactNode;
  /** あれば一覧へのリンクになる */
  href?: string;
};

/** ダッシュボードの数値の一覧（.tiles / .tile）。項目名を左、数値を右にそろえて縦に並べる */
export function Tiles({ items }: { items: TileItem[] }) {
  return (
    <div className="tiles">
      {items.map((t, i) =>
        t.href ? (
          <a key={i} className="tile" href={t.href}>
            <span className="tile-value">{t.value}</span>
            <span className="muted small">{t.label}</span>
          </a>
        ) : (
          <div key={i} className="tile">
            <span className="tile-value">{t.value}</span>
            <span className="muted small">{t.label}</span>
          </div>
        ),
      )}
    </div>
  );
}
