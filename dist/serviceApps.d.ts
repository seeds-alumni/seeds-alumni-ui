import type { ReactNode } from 'react';
import type { AppSwitcherItem } from './AppSwitcher';
/**
 * 管理画面のサービスの切り替え（<ConsoleShell apps>・<AppSwitcher>）に並べる、SEEDS同窓会のサービスの一覧（docs/catalog.md §3.11、1.13.0）。
 * 並べるサービス・名前・順番・行き先・表示する相手は、すべての管理画面でここの1か所にそろえる（それまでは各アプリに同じ内容を複製していた）。
 * - 表示するのは利用の権限があるサービスだけ（SEEDS-ID の Member API の apps と seeds_id_admin で判定する）。いま開いているサービスは常に含める
 * - 表示するサービスが1つ（いまのサービスだけ）なら、切り替えそのものを表示しない（空の配列を返す）
 * - 行き先は本番のホスト名で開いていれば本番、それ以外（開発環境・ローカル）は開発環境の URL
 * - アイコンは共通 UI では配布しないので（§3.12）、各アプリが Lucide から複製したものを `icons` で渡す。
 *   `Record<ServiceKey, ReactNode>` なので、サービスを追加して版を上げると、アイコンの足りないアプリは型の確認で止まる
 * - 素の HTML のサイト（SEEDS-TOTP の script.js）は、この一覧と同じ内容を複製している。サービスを追加したらそこも修正する
 */
export type ServiceKey = 'id' | 'events' | 'accounting' | 'notes' | 'mailer' | 'totp';
/** 利用の権限（SEEDS-ID の Member API の /v1/members/me の apps と seeds_id_admin） */
export type ServiceAccess = {
    apps?: Record<string, string[]> | null;
    seedsIdAdmin?: boolean | null;
};
export type ServiceApp = {
    key: ServiceKey;
    /** 切り替えに出す名前（docs/writing.md §6.1） */
    label: string;
    /** ホスト名の先頭（本番は `<host>.seeds-alumni.jp`、開発環境は `dev-<host>.seeds-alumni.jp`） */
    host: string;
    /** 管理画面のトップのパス */
    path: string;
    /** この人に表示するか */
    allowed: (a: ServiceAccess) => boolean;
};
/** 並べるサービス（この順に表示する） */
export declare const SERVICE_APPS: readonly ServiceApp[];
/** 本番のホスト名か（それ以外は開発環境の行き先にする） */
export declare const isProductionHost: (hostname: string) => boolean;
/** サービスの切り替えに渡す一覧（表示しないときは空の配列） */
export declare function serviceApps(current: ServiceKey, access: ServiceAccess, icons: Record<ServiceKey, ReactNode>, hostname?: string): AppSwitcherItem[];
