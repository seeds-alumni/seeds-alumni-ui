import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card } from './Card';
import { Field } from './Field';
const DEFAULT_LABELS = {
    google: 'Google でログイン',
    discord: 'Discord でログイン',
};
/**
 * ログインの入口（すべてのサービスで同じ形。docs/catalog.md §4.1）。
 * Google などは `.choice`、メールアドレスはこの画面で入力し、`login_hint` で IdP の入力欄に渡す（IdP の画面で再入力させない）。
 * 1つのことだけをするページなので、`<AppShell narrow>` の中に置く
 */
export function LoginPanel({ title = 'ログインしてください', level = 1, methods = ['google', 'email'], action = '/auth/login', returnTo, labels, error, children }) {
    const href = (m) => {
        const q = new URLSearchParams({ method: m });
        if (returnTo)
            q.set('return_to', returnTo);
        return `${action}?${q.toString()}`;
    };
    const links = methods.filter((m) => m !== 'email');
    return (_jsxs(Card, { title: title, level: level, className: "login-panel", children: [error && _jsx("p", { className: "error", role: "alert", children: error }), children, _jsx("p", { className: "muted", children: "\u30D1\u30B9\u30EF\u30FC\u30C9\u306F\u4E0D\u8981\u3067\u3059\u3002" }), links.length > 0 && (_jsx("div", { className: "stack", children: links.map((m) => (_jsx("a", { className: "choice", href: href(m), children: labels?.[m] ?? DEFAULT_LABELS[m] ?? m }, m))) })), links.length > 0 && methods.includes('email') && _jsx("p", { className: "login-or", children: "\u307E\u305F\u306F" }), methods.includes('email') && (_jsxs("form", { className: links.length > 0 ? 'form' : 'form mt-md', method: "get", action: action, children: [_jsx("input", { type: "hidden", name: "method", value: "email" }), returnTo && _jsx("input", { type: "hidden", name: "return_to", value: returnTo }), _jsx(Field, { label: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9", hint: "\u78BA\u8A8D\u30B3\u30FC\u30C9\u3092\u30E1\u30FC\u30EB\u3067\u9001\u4FE1\u3057\u307E\u3059\u3002", children: _jsx("input", { type: "email", name: "login_hint", autoComplete: "email", maxLength: 200, required: true }) }), _jsx("div", { children: _jsx("button", { type: "submit", className: "button primary", children: "\u30E1\u30FC\u30EB\u30A2\u30C9\u30EC\u30B9\u3067\u30ED\u30B0\u30A4\u30F3" }) })] }))] }));
}
