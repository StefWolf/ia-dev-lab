import type { EntityBase } from "../datas/EntityBase";
import { EntityType } from "../enums/entityType";
import {
  createEmptyHandJoints,
  createEmptyPose,
  type playerData,
} from "../datas/Player_data";
import type { SocketData } from "./SocketData";

export class WebSocketController {
  constructor(private readonly entities: Map<EntityType, EntityBase<unknown>>) {}

  handleJoin(message: SocketData): void {
    const entityType = this.resolveEntityType(message.typeEntity);

    switch (entityType) {
      case EntityType.PLAYERDATA: {
        const players = this.entities.get(EntityType.PLAYERDATA) as EntityBase<playerData> | undefined;
        // TODO: quando SocketData trouxer um id estável, checar players.readData(id) antes de criar.
        
        break;
      }
    }
  }

  handleUpdate(message: SocketData): void {
    const entityType = this.resolveEntityType(message.typeEntity);

    switch (entityType) {
      case EntityType.PLAYERDATA: {
        // TODO: EntityBase ainda não expõe uma forma de listar todos os registros;
        // quando isso existir, propagar aqui o estado de todos os players para a rede.
        break;
      }
    }
  }

  handleLeave(message: SocketData): void {
    const entityType = this.resolveEntityType(message.typeEntity);

    switch (entityType) {
      case EntityType.PLAYERDATA: {
        // TODO: quando SocketData trouxer o id do player, buscar o EntityBase<playerData>
        // em this.entities e chamar players.deleteData(id) com o id correto.
        break;
      }
    }
  }

  private resolveEntityType(typeEntity: string): EntityType | undefined {
    return EntityType[typeEntity as keyof typeof EntityType] as EntityType | undefined;
  }
}
