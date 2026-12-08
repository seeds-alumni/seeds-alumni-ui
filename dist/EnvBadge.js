import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect } from 'react';
/**
 * 本番以外の環境で、ヘッダーのサイト名の右に環境名（「開発環境」など）を表示する（.env-badge）。
 * label が空なら何も表示しない。表示しているあいだは、タブのタイトルの先頭にも [環境名] を付け、
 * <html data-env="環境名"> でヘッダーの帯を淡い黄色にする（css/components.css）。
 * 環境名の取り方（API・環境変数など）はアプリが決め、<AppHeader envLabel> に渡す。
 */
export function EnvBadge({ label }) {
    useEnvTitle(label);
    if (!label)
        return null;
    return (_jsx("div", { className: "env-badge", role: "note", "aria-label": `この画面は${label}です`, children: label }));
}
/** タブのタイトルの先頭に [環境名] を付け（画面が title を変更しても再度付ける）、<html data-env> を設定する */
export function useEnvTitle(label) {
    useEffect(() => {
        if (!label)
            return;
        const root = document.documentElement;
        root.dataset.env = label;
        const prefix = `[${label}] `;
        const apply = () => {
            if (!document.title.startsWith(prefix))
                document.title = prefix + document.title;
        };
        apply();
        const titleEl = document.querySelector('title');
        const observer = titleEl ? new MutationObserver(apply) : null;
        if (titleEl)
            observer?.observe(titleEl, { childList: true });
        return () => {
            observer?.disconnect();
            delete root.dataset.env;
        };
    }, [label]);
}
