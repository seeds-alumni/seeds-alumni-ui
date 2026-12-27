import { useSyncExternalStore } from 'react';
import v1Css from '../cdn/v1/css/index.css?inline';
import v2Css from '../css/index.css?inline';

/** 見本に当てる共通 UI のバージョン。v1 は 1.14.0 の写し（cdn/v1/） */
export type UiVersion = 'v1' | 'v2';

/** v2 で <LoginPanel> に追加した「または」は v1 にないので、余白（以前の .mt-md）だけを残して隠す */
const V1_ONLY = '.login-or { visibility: hidden; height: var(--space-md); margin: 0; }';
const CSS: Record<UiVersion, string> = { v1: `${v1Css}\n${V1_ONLY}`, v2: v2Css };
const listeners = new Set<() => void>();
const style = document.head.appendChild(document.createElement('style'));
let current: UiVersion = 'v2';
style.textContent = CSS[current];

/** 見本の CSS を差し替える。部品のマークアップは、どちらのバージョンでも最新のもの（v1 からの部品の変更は追加だけ） */
export function applyUiVersion(value: unknown) {
  const next: UiVersion = value === 'v1' ? 'v1' : 'v2';
  if (next === current) return;
  current = next;
  style.textContent = CSS[next];
  for (const notify of listeners) notify();
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => { listeners.delete(notify); };
};

export const useUiVersion = () => useSyncExternalStore(subscribe, () => current);
