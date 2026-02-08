export type ServingStatus = "COOKING" | "SERVE_REQUESTED" | "SERVING" | "SERVED";

export type ServingRequest = {
    id: string;          // 라인아이템 id (중요: lock/claim 단위)
    tableNo: number;
    menuName: string;
    quantity: number;
    status: ServingStatus;
    claimedBy?: string;  // 서버(직원) 식별자 (예: staff-1)
    updatedAt: number;
};

export type ServingFilter = {
  menuQuery: string;     // 메뉴 이름 검색
  tableNo?: number;      // 테이블 번호 필터(선택)
};

export type WSMessage =
    | { type: "SERVING_LIST_SNAPSHOT"; payload: { items: ServingRequest[] } }
    | { type: "SERVE_REQUESTED"; payload: { item: ServingRequest } }
    | { type: "SERVE_CLAIMED"; payload: { id: string; claimedBy: string; updatedAt: number } }
    | { type: "SERVE_CLAIM_FAILED"; payload: { id: string; reason: "ALREADY_CLAIMED" | "NOT_REQUESTED" } }
    | { type: "SERVE_COMPLETED"; payload: { id: string; updatedAt: number } }
    | { type: "PING" }
    | { type: "PONG" };

export type WSCommand =
    | { type: "SUBSCRIBE"; payload: { role: "MANAGER" | "SERVER"; clientId: string } }
    | { type: "MANAGER_REQUEST_SERVE"; payload: { id: string } }
    | { type: "SERVER_CLAIM_SERVE"; payload: { id: string; clientId: string } }
    | { type: "SERVER_COMPLETE_SERVE"; payload: { id: string; clientId: string } };
