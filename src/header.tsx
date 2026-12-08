import type { Ref } from 'react';

/**
 * <AppHeader>・<ConsoleShell> のヘッダーで共通の部品（index.ts から export しない）。
 * マークアップは docs/usage.md の素の HTML と同じにする
 */

/** 左上のサイト名（ロゴの画像か「S」の四角＋サイト名） */
export function Brand({ title, href, mark, logoSrc }: { title: string; href: string; mark: string; logoSrc?: string }) {
  return (
    <a className="brand" href={href}>
      {logoSrc ? <img className="brand-mark" src={logoSrc} alt="" height={32} /> : <span className="brand-mark" aria-hidden="true">{mark}</span>}
      <span className="brand-name">{title}</span>
    </a>
  );
}

/** メニューを開け閉めする3本線のボタン（.nav-toggle） */
export function NavToggle({ buttonRef, controls, open, onToggle }: { buttonRef: Ref<HTMLButtonElement>; controls: string; open: boolean; onToggle: () => void }) {
  return (
    <button
      ref={buttonRef}
      type="button"
      className="nav-toggle"
      aria-controls={controls}
      aria-expanded={open}
      aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}
      onClick={onToggle}
    >
      <span className="nav-toggle-bars" aria-hidden="true" />
    </button>
  );
}
