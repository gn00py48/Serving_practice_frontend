type OnMessage<T> = (msg: T) => void;

export class WSClient<TIn, TOut> {
    private ws?: WebSocket;
    private url: string;
    private onMessage: OnMessage<TIn>;
    private reconnectTimer?: number;

    constructor(url: string, onMessage: OnMessage<TIn>) {
        this.url = url;
        this.onMessage = onMessage;
    }

    connect() {
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
        // 연결 성공
        };

        this.ws.onmessage = (event) => {
        try {
            const data = JSON.parse(event.data) as TIn;
            this.onMessage(data);
        } catch {
            // ignore
        }
        };

        this.ws.onclose = () => {
        // 자동 재연결 (2초)
        window.clearTimeout(this.reconnectTimer);
        this.reconnectTimer = window.setTimeout(() => this.connect(), 2000);
        };
    }

    send(payload: TOut) {
        if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
        this.ws.send(JSON.stringify(payload));
    }

    close() {
        window.clearTimeout(this.reconnectTimer);
        this.ws?.close();
    }
}
