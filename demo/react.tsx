import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../css/index.css';
import { ConsoleDemo } from './console';
import { AdminDemo, ApplicationFormPage, LoginPage, MemberPortalPage } from './samples';

/**
 * 画面の型のデモ。既定（#console）で管理コンソール（#console/members など。いまの各サービスの管理画面の型）、
 * #member で会員向けのページ（#member/profile など）、#tabs でタブの枠の管理画面（画面が少ない管理画面の型）。
 * 見本のデータは架空のもの
 */

/** ?env=none を付けると環境の表示を消し、本番の見た目（深緑のヘッダー）を確認できる */
const ENV_LABEL = new URLSearchParams(location.search).get('env') === 'none' ? null : 'デモ';

function useHash() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const on = () => setHash(location.hash);
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return hash;
}

function Demo() {
  const hash = useHash();
  if (hash.startsWith('#member')) return <MemberPortalPage envLabel={ENV_LABEL} page={hash.replace(/^#member\/?/, '')} />;
  if (hash === '#login') return <LoginPage />;
  if (hash === '#apply') return <ApplicationFormPage />;
  if (hash.startsWith('#tabs')) return <AdminDemo route={hash.replace(/^#tabs\/?/, '')} envLabel={ENV_LABEL} />;
  return <ConsoleDemo route={hash.replace(/^#(console)?\/?/, '')} envLabel={ENV_LABEL} />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
);
