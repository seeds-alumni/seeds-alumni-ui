import { useCallback, useEffect, useRef, useState } from 'react';
import { Badge } from './Badge';

export type AppMembersOptions = {
  /** 一覧を取得できる人（アプリの管理者）だけ true にする。既定は true */
  enabled?: boolean;
  /** このどれかの利用権があればよい（省略すると、アプリの利用権が1つでもあればよい） */
  roles?: readonly string[];
};

export type AppMembersState = {
  /** 利用権がないと確認できたときだけ true。読み込み中・取得できないときは false（誤って「利用権なし」と表示しない） */
  lacks: (userId: number | string) => boolean;
  /** 会員を追加した後などに読み直す */
  reload: () => void;
};

type Member = { user_id: number; roles?: string[] };

/**
 * アプリの利用権のある会員（SEEDS-ID の GET /v1/apps/<アプリ>/members を中継する、各アプリの API）を画面ごとに1回取得する。
 * url の応答は { members: [{ user_id, roles }] }。失敗しても画面の操作は止めない（ログインの画面にも移らない）
 */
export function useAppMembers(url: string, { enabled = true, roles }: AppMembersOptions = {}): AppMembersState {
  const [holders, setHolders] = useState<Set<string> | null>(null);
  const latest = useRef(0);
  const roleKey = roles?.join(',');
  const reload = useCallback(() => {
    const request = ++latest.current;
    if (!enabled) {
      setHolders(null);
      return;
    }
    const wanted = roleKey?.split(',');
    fetch(url, { credentials: 'same-origin' })
      .then((r) => (r.ok ? (r.json() as Promise<{ members?: Member[] }>) : null))
      .catch(() => null)
      .then((body) => {
        if (request !== latest.current) return;
        const members = Array.isArray(body?.members) ? body.members : null;
        setHolders(members && new Set(members.filter((m) => !wanted || m.roles?.some((r) => wanted.includes(r))).map((m) => String(m.user_id))));
      });
  }, [url, enabled, roleKey]);
  useEffect(() => {
    reload();
    return () => {
      latest.current++;
    };
  }, [reload]);
  const lacks = useCallback((userId: number | string) => holders !== null && !holders.has(String(userId)), [holders]);
  return { lacks, reload };
}

/** 追加した会員に、アプリの利用権（SEEDS-ID の「利用するアプリ」）がないことの印。氏名の後に置く */
export function NoAccessBadge() {
  return <> <Badge kind="warn">利用権なし</Badge></>;
}
