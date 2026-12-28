import { type ReactNode } from 'react';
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
export declare function AddPanel({ label, icon, disabled, children }: AddPanelProps): import("react").JSX.Element;
