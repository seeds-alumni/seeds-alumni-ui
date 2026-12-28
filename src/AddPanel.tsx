import { useEffect, useRef, useState, type ReactNode } from 'react';

export type AddPanelProps = {
  /** ボタンの文字（「所属・役割を追加」） */
  label: ReactNode;
  /** ボタンの文字の前に置くアイコン（アプリの icons.plus） */
  icon?: ReactNode;
  disabled?: boolean;
  /** 追加の欄。close は「キャンセル」を押したとき・追加できたときに呼ぶ */
  children: (close: () => void) => ReactNode;
};

/**
 * 追加の欄の開閉。ふだんはボタンだけを置き、押すとその場所に欄を出す。
 * 開いたら最初の入力欄に、閉じたらボタンにフォーカスを移す。閉じると入力中の内容は消える
 */
export function AddPanel({ label, icon, disabled, children }: AddPanelProps) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const toggled = useRef(false);
  useEffect(() => {
    // 画面を開いただけのときは、フォーカスを動かさない
    if (!toggled.current) return;
    if (open) panel.current?.querySelector<HTMLElement>(':is(input:not([type="hidden"]), select, textarea):not(:disabled)')?.focus();
    else button.current?.focus();
  }, [open]);
  const toggle = (next: boolean) => {
    toggled.current = true;
    setOpen(next);
  };
  return open
    ? <div ref={panel} className="add-panel">{children(() => toggle(false))}</div>
    : <div className="add-panel"><button ref={button} type="button" className="button secondary" aria-expanded={false} disabled={disabled} onClick={() => toggle(true)}>{icon}{label}</button></div>;
}
