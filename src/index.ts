import type { EntityBase } from "./datas/EntityBase";
import { PlayerData } from "./datas/Player_data";
import { EntityType } from "./enums/entityType";
import type { SocketData } from "./websocket/SocketData";
import { WebSocketController } from "./websocket/WebSocketController";
import { WebSocketManager } from "./websocket/WebSocketManager";

const entities = new Map<EntityType, EntityBase<unknown>>([[EntityType.PLAYERDATA, new PlayerData()]]);

const controller = new WebSocketController(entities);
const manager = new WebSocketManager(controller);

const server = Bun.serve<SocketData>({
  port: 3000,
  fetch(req, bunServer) {
    const typeEntity = EntityType[EntityType.PLAYERDATA];
    const upgraded = bunServer.upgrade(req, { data: { typeEntity } });
    if (upgraded) return undefined;

    return new Response("WebSocket server is running", { status: 200 });
  },
  websocket: {
    message(ws, message) {
      manager.handleMessage(ws, message);
    },
    close(ws) {
      manager.handleClose(ws);
    },
  },
});

console.log(`WebSocket server listening on port ${server.port}`);
