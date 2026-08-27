import type { ControllerBase } from "./ControllerBase";
import type { EntityBase } from "../datas/EntityBase";
import { PlayerData, type playerData } from "../datas/Player_data";

export class PlayerDataController implements ControllerBase<playerData> {
  entity: EntityBase<playerData> = new PlayerData();

  createData(item: playerData): void {
    this.entity.createData(item);
  }

  readData(id: string): playerData | undefined {
    return this.entity.readData(id);
  }

  updateData(id: string, item: playerData): void {
    this.entity.updateData(id, item);
  }

  deleteData(id: string): void {
    this.entity.deleteData(id);
  }
}
