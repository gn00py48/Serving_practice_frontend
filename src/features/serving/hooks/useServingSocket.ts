import { useEffect, useMemo } from "react";
import { WSClient } from "../../../shared/lib/wsClient";
import { useServingStore } from "../store/servingStore";
import type { WSCommand, WSMessage } from "../types/serving.types";

const WS_URL = import.meta.env.VITE_WS_URL as string; // 예: ws://localhost:8080/ws

export function useServingSocket(role: "MANAGER" | "SERVER", clientId: string) {
    const setSnapshot = useServingStore((s) => s.setSnapshot);
    const upsert = useServingStore((s) => s.upsert);
    const claimRollback = useServingStore((s) => s.claimRollback);

    const client = useMemo(() => {
        return new WSClient<WSMessage, WSCommand>(WS_URL, (msg) => {
        if (msg.type === "SERVING_LIST_SNAPSHOT") {
            setSnapshot(msg.payload.items);
        }
        if (msg.type === "SERVE_REQUESTED") {
            upsert(msg.payload.item);
        }
        if (msg.type === "SERVE_CLAIMED") {
            // 백엔드가 알려준 최종 값으로 반영하는 게 베스트지만,
            // 최소 정보만 받는다면 store에서 id 찾아 업데이트하는 로직을 추가해도 됨.
            // 여기서는 단순화를 위해 "upsert를 위한 전체 item"이 오지 않는다고 가정했으니,
            // 스냅샷 방식 or 별도 업데이트 함수를 추가하는 방식 중 택1.
        }
        if (msg.type === "SERVE_CLAIM_FAILED") {
            claimRollback(msg.payload.id);
        }
        if (msg.type === "SERVE_COMPLETED") {
            // 완료도 마찬가지로 업데이트 함수 추가 가능
        }
        });
    }, [claimRollback, setSnapshot, upsert]);

    useEffect(() => {
        client.connect();
        client.send({ type: "SUBSCRIBE", payload: { role, clientId } });
        return () => client.close();
    }, [client, role, clientId]);

    return client;
}
