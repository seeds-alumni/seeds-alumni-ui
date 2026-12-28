import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from 'react';
import { Badge } from './Badge';
/**
 * アプリの利用権のある会員（SEEDS-ID の GET /v1/apps/<アプリ>/members を中継する、各アプリの API）を画面ごとに1回取得する。
 * url の応答は { members: [{ user_id, roles }] }。失敗しても画面の操作は止めない（ログインの画面にも移らない）
 */
export function useAppMembers(url, { enabled = true, roles } = {}) {
    const [holders, setHolders] = useState(null);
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
            .then((r) => (r.ok ? r.json() : null))
            .catch(() => null)
            .then((body) => {
            if (request !== latest.current)
                return;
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
    const lacks = useCallback((userId) => holders !== null && !holders.has(String(userId)), [holders]);
    return { lacks, reload };
}
/** 追加した会員に、アプリの利用権（SEEDS-ID の「利用するアプリ」）がないことの印。氏名の後に置く */
export function NoAccessBadge() {
    return _jsxs(_Fragment, { children: [" ", _jsx(Badge, { kind: "warn", children: "\u5229\u7528\u6A29\u306A\u3057" })] });
}
