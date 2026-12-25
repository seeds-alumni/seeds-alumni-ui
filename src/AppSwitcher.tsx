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
export function AppSwitcher({ apps, label = 'SEEDS同窓会のサービス' }: AppSwitcherProps) {
  return (
    <details className="dropdown app-switcher">
      <summary className="app-switcher-button" aria-label="サービスの切り替え">
        <span className="app-switcher-dots" aria-hidden="true" />
      </summary>
      <div className="dropdown-menu app-switcher-menu">
        {label != null && <p className="dropdown-label">{label}</p>}
        <ul className="app-switcher-grid">
          {apps.map((a, n) => (
            <li key={n}>
              <a className="app-switcher-item" href={a.href} aria-current={a.current ? 'page' : undefined}>
                <span className="app-switcher-icon" aria-hidden="true">
                  {a.icon ?? (a.mark ?? (typeof a.label === 'string' ? a.label.replace(/^SEEDS-?/, '').slice(0, 1) : ''))}
                </span>
                <span className="app-switcher-name">{a.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
