import { EntityType } from "../enums/entityType";

export interface EntityBase<T> {
  entityType: EntityType;

  createData(item: T): void;
  readData(id: string): T | undefined;
  updateData(id: string, item: T): void;
  deleteData(id: string): void;
}
