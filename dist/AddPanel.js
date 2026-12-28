import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
/**
 * 追加の欄の開閉。ふだんはボタンだけを置き、押すとその場所に欄を出す。
 * 開いたら最初の入力欄に、閉じたらボタンにフォーカスを移す。閉じると入力中の内容は消える
 */
export function AddPanel({ label, icon, disabled, children }) {
    const [open, setOpen] = useState(false);
    const panel = useRef(null);
    const button = useRef(null);
    const toggled = useRef(false);
    useEffect(() => {
        // 画面を開いただけのときは、フォーカスを動かさない
        if (!toggled.current)
            return;
        if (open)
            panel.current?.querySelector(':is(input:not([type="hidden"]), select, textarea):not(:disabled)')?.focus();
        else
            button.current?.focus();
    }, [open]);
    const toggle = (next) => {
        toggled.current = true;
        setOpen(next);
    };
    return open
        ? _jsx("div", { ref: panel, className: "add-panel", children: children(() => toggle(false)) })
        : _jsx("div", { className: "add-panel", children: _jsxs("button", { ref: button, type: "button", className: "button secondary", "aria-expanded": false, disabled: disabled, onClick: () => toggle(true), children: [icon, label] }) });
}
