import type { ServerWebSocket } from "bun";
import type { ClientMessage } from "./messages";
import type { SocketData } from "./SocketData";
import type { WebSocketController } from "./WebSocketController";

export class WebSocketManager {
  constructor(private readonly controller: WebSocketController) {}

  handleMessage(ws: ServerWebSocket<SocketData>, raw: string | Buffer): void {
    const message = this.parseMessage(raw);
    if (!message) return;

    switch (message.type) {
      case "join":
        console.log(`[WebSocketManager] join acionado pela entidade: ${ws.data.typeEntity}`);
        this.controller.handleJoin(ws.data);
        break;
      case "update":
        this.controller.handleUpdate(ws.data);
        break;
      case "leave":
        console.log(`[WebSocketManager] leave acionado pela entidade: ${ws.data.typeEntity}`);
        this.controller.handleLeave(ws.data);
        break;
    }
  }

  handleClose(ws: ServerWebSocket<SocketData>): void {
    console.log(`[WebSocketManager] leave acionado pela entidade: ${ws.data.typeEntity}`);
    this.controller.handleLeave(ws.data);
  }

  private parseMessage(raw: string | Buffer): ClientMessage | undefined {
    try {
      return JSON.parse(raw.toString()) as ClientMessage;
    } catch {
      return undefined;
    }
  }
}
