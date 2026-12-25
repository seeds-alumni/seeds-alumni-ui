/** 並べるサービス（この順に表示する） */
export const SERVICE_APPS = [
    { key: 'id', label: '会員管理システム', host: 'id', path: '/admin', allowed: (a) => !!a.seedsIdAdmin },
    { key: 'events', label: 'イベント管理画面', host: 'events', path: '/admin', allowed: (a) => !!a.apps?.events?.includes('admin') },
    { key: 'accounting', label: '会計システム', host: 'kaikei', path: '/', allowed: (a) => !!a.apps?.accounting?.length },
    { key: 'notes', label: 'SEEDS-NOTE', host: 'notes', path: '/', allowed: (a) => !!a.apps?.notes?.length },
    { key: 'mailer', label: 'SEEDS-POST', host: 'post', path: '/', allowed: (a) => !!a.apps?.mailer?.length },
    { key: 'totp', label: 'SEEDS-TOTP', host: 'totp', path: '/', allowed: (a) => !!a.apps?.totp?.length },
];
const DOMAIN = 'seeds-alumni.jp';
/** 本番のホスト名か（それ以外は開発環境の行き先にする） */
export const isProductionHost = (hostname) => SERVICE_APPS.some((s) => hostname === `${s.host}.${DOMAIN}`);
/** サービスの切り替えに渡す一覧（表示しないときは空の配列） */
export function serviceApps(current, access, icons, hostname = typeof location === 'undefined' ? '' : location.hostname) {
    const shown = SERVICE_APPS.filter((s) => s.key === current || s.allowed(access));
    if (shown.length <= 1)
        return [];
    const prefix = isProductionHost(hostname) ? '' : 'dev-';
    return shown.map((s) => ({
        label: s.label,
        href: `https://${prefix}${s.host}.${DOMAIN}${s.path}`,
        icon: icons[s.key],
        current: s.key === current,
    }));
}
