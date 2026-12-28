import type { ReactNode } from 'react';
import { Card } from './Card';
import { Field } from './Field';

/** ログイン方法（`email` 以外は `.choice` のリンク、`email` はこの画面でメールアドレスを入力するフォーム） */
export type LoginMethod = 'google' | 'email' | (string & {});

export type LoginPanelProps = {
  /** カードの見出し（既定は「ログインしてください」。docs/writing.md の定型文） */
  title?: ReactNode;
  /** 見出しの段（既定は 1＝画面の題名）。ほかに画面の題名がある画面に置くときは 2 */
  level?: 1 | 2;
  /** 表示するログイン方法（既定は Google とメールアドレス）。並べた順に表示し、`email` はいつも最後のフォーム */
  methods?: readonly LoginMethod[];
  /** ログインを始める URL（既定は `/auth/login`）。`method`・`return_to`・`login_hint` を付けて開く */
  action?: string;
  /** ログインの後に戻るこのサイトの中のパス（`return_to`） */
  returnTo?: string;
  /** `email` 以外の方法のラベル（既定は「Google でログイン」など）。足りないものは方法の名前をそのまま出す */
  labels?: Record<string, string>;
  /** ログインできなかった理由（カードの一番上に赤で表示する） */
  error?: ReactNode;
  /** ログイン方法の上の説明（誰がどの方法でログインするか。短く） */
  children?: ReactNode;
};

const DEFAULT_LABELS: Record<string, string> = {
  google: 'Google でログイン',
  discord: 'Discord でログイン',
};

/**
 * ログインの入口（すべてのサービスで同じ形。docs/catalog.md §4.1）。
 * Google などは `.choice`、メールアドレスはこの画面で入力し、`login_hint` で IdP の入力欄に渡す（IdP の画面で再入力させない）。
 * 1つのことだけをするページなので、`<AppShell narrow>` の中に置く
 */
export function LoginPanel({ title = 'ログインしてください', level = 1, methods = ['google', 'email'], action = '/auth/login', returnTo, labels, error, children }: LoginPanelProps) {
  const href = (m: string) => {
    const q = new URLSearchParams({ method: m });
    if (returnTo) q.set('return_to', returnTo);
    return `${action}?${q.toString()}`;
  };
  const links = methods.filter((m) => m !== 'email');
  return (
    <Card title={title} level={level} className="login-panel">
      {error && <p className="error" role="alert">{error}</p>}
      {children}
      <p className="muted">パスワードは不要です。</p>
      {links.length > 0 && (
        <div className="stack">
          {links.map((m) => (
            <a key={m} className="choice" href={href(m)}>{labels?.[m] ?? DEFAULT_LABELS[m] ?? m}</a>
          ))}
        </div>
      )}
      {links.length > 0 && methods.includes('email') && <p className="login-or">または</p>}
      {methods.includes('email') && (
        <form className={links.length > 0 ? 'form' : 'form mt-md'} method="get" action={action}>
          <input type="hidden" name="method" value="email" />
          {returnTo && <input type="hidden" name="return_to" value={returnTo} />}
          <Field label="メールアドレス" hint="確認コードをメールで送信します。">
            <input type="email" name="login_hint" autoComplete="email" maxLength={200} required />
          </Field>
          <div><button type="submit" className="button primary">メールアドレスでログイン</button></div>
        </form>
      )}
    </Card>
  );
}
