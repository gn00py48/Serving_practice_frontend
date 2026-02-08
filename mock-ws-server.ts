import { WebSocketServer, WebSocket, RawData } from "ws";

type ServingStatus = "COOKING" | "SERVE_REQUESTED" | "SERVING" | "SERVED";
type ServingRequest = {
  id: string;
  tableNo: number;
  menuName: string;
  quantity: number;
  status: ServingStatus;
  claimedBy?: string;
  updatedAt: number;
};

type WSMessage =
  | { type: "SERVING_LIST_SNAPSHOT"; payload: { items: ServingRequest[] } }
  | { type: "SERVE_REQUESTED"; payload: { item: ServingRequest } }
  | { type: "SERVE_CLAIMED"; payload: { id: string; claimedBy: string; updatedAt: number } }
  | { type: "SERVE_CLAIM_FAILED"; payload: { id: string; reason: "ALREADY_CLAIMED" | "NOT_REQUESTED" } }
  | { type: "SERVE_COMPLETED"; payload: { id: string; updatedAt: number } };

type WSCommand =
  | { type: "SUBSCRIBE"; payload: { role: "MANAGER" | "SERVER"; clientId: string } }
  | { type: "MANAGER_REQUEST_SERVE"; payload: { id: string } }
  | { type: "SERVER_CLAIM_SERVE"; payload: { id: string; clientId: string } }
  | { type: "SERVER_COMPLETE_SERVE"; payload: { id: string; clientId: string } };

const wss = new WebSocketServer({ port: 8090 });

let items: ServingRequest[] = [
  { id: "i-1", tableNo: 3, menuName: "김치볶음밥", quantity: 1, status: "COOKING", updatedAt: Date.now() },
  { id: "i-2", tableNo: 7, menuName: "콜라", quantity: 2, status: "COOKING", updatedAt: Date.now() },
  { id: "i-3", tableNo: 3, menuName: "라면", quantity: 1, status: "COOKING", updatedAt: Date.now() },
];

function broadcast(msg: WSMessage) {
  const raw = JSON.stringify(msg);
  wss.clients.forEach((c) => c.send(raw));
}

function snapshot() {
  broadcast({ type: "SERVING_LIST_SNAPSHOT", payload: { items } });
}

wss.on("connection", (ws: WebSocket) => {
  snapshot();

  ws.on("message", (data: RawData) => {
    const cmd = JSON.parse(data.toString()) as WSCommand;

    if (cmd.type === "MANAGER_REQUEST_SERVE") {
      const target = items.find((x) => x.id === cmd.payload.id);
      if (!target) return;

      // COOKING -> SERVE_REQUESTED
      if (target.status === "COOKING") {
        target.status = "SERVE_REQUESTED";
        target.updatedAt = Date.now();

        broadcast({ type: "SERVE_REQUESTED", payload: { item: { ...target } } });
        snapshot();
      }
      return;
    }

    if (cmd.type === "SERVER_CLAIM_SERVE") {
      const target = items.find((x) => x.id === cmd.payload.id);
      if (!target) return;

      // 이미 누가 잡았거나, 아직 요청이 아닌 상태면 실패
      if (target.status !== "SERVE_REQUESTED") {
        broadcast({
          type: "SERVE_CLAIM_FAILED",
          payload: {
            id: target.id,
            reason: target.status === "SERVING" ? "ALREADY_CLAIMED" : "NOT_REQUESTED",
          },
        });
        return;
      }

      // 성공: SERVE_REQUESTED -> SERVING
      target.status = "SERVING";
      target.claimedBy = cmd.payload.clientId;
      target.updatedAt = Date.now();

      broadcast({
        type: "SERVE_CLAIMED",
        payload: { id: target.id, claimedBy: target.claimedBy, updatedAt: target.updatedAt },
      });
      snapshot();
      return;
    }

    if (cmd.type === "SERVER_COMPLETE_SERVE") {
      const target = items.find((x) => x.id === cmd.payload.id);
      if (!target) return;

      // 본인이 잡은 건만 완료 가능
      if (target.status === "SERVING" && target.claimedBy === cmd.payload.clientId) {
        target.status = "SERVED";
        target.updatedAt = Date.now();

        broadcast({ type: "SERVE_COMPLETED", payload: { id: target.id, updatedAt: target.updatedAt } });
        snapshot();
      }
      return;
    }
  });
});

console.log("Mock WS Server running on ws://localhost:8090");
