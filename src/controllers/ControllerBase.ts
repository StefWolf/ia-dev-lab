import type { EntityBase } from "../datas/EntityBase";

export interface ControllerBase<T> {
  entity: EntityBase<T>;

  createData(item: T): void;
  readData(id: string): T | undefined;
  updateData(id: string, item: T): void;
  deleteData(id: string): void;
}
