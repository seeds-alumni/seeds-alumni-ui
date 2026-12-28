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
/**
 * アプリの利用権のある会員（SEEDS-ID の GET /v1/apps/<アプリ>/members を中継する、各アプリの API）を画面ごとに1回取得する。
 * url の応答は { members: [{ user_id, roles }] }。失敗しても画面の操作は止めない（ログインの画面にも移らない）
 */
export declare function useAppMembers(url: string, { enabled, roles }?: AppMembersOptions): AppMembersState;
/** 追加した会員に、アプリの利用権（SEEDS-ID の「利用するアプリ」）がないことの印。氏名の後に置く */
export declare function NoAccessBadge(): import("react").JSX.Element;
