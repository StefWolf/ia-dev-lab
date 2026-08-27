import type { EntityBase } from "./EntityBase";
import { EntityType } from "../enums/entityType";

export type Vector3 = { x: number; y: number; z: number };

export type Quaternion = { x: number; y: number; z: number; w: number };

export type Pose = {
  position: Vector3;
  rotation: Quaternion;
};

export type HandJoints = {
  wrist: Pose;
  palm: Pose;
  thumbMetacarpal: Pose;
  thumbProximal: Pose;
  thumbDistal: Pose;
  thumbTip: Pose;
  indexMetacarpal: Pose;
  indexProximal: Pose;
  indexIntermediate: Pose;
  indexDistal: Pose;
  indexTip: Pose;
  middleMetacarpal: Pose;
  middleProximal: Pose;
  middleIntermediate: Pose;
  middleDistal: Pose;
  middleTip: Pose;
  ringMetacarpal: Pose;
  ringProximal: Pose;
  ringIntermediate: Pose;
  ringDistal: Pose;
  ringTip: Pose;
  littleMetacarpal: Pose;
  littleProximal: Pose;
  littleIntermediate: Pose;
  littleDistal: Pose;
  littleTip: Pose;
};

export const createEmptyPose = (): Pose => ({
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0, w: 1 },
});

export const createEmptyHandJoints = (): HandJoints => ({
  wrist: createEmptyPose(),
  palm: createEmptyPose(),
  thumbMetacarpal: createEmptyPose(),
  thumbProximal: createEmptyPose(),
  thumbDistal: createEmptyPose(),
  thumbTip: createEmptyPose(),
  indexMetacarpal: createEmptyPose(),
  indexProximal: createEmptyPose(),
  indexIntermediate: createEmptyPose(),
  indexDistal: createEmptyPose(),
  indexTip: createEmptyPose(),
  middleMetacarpal: createEmptyPose(),
  middleProximal: createEmptyPose(),
  middleIntermediate: createEmptyPose(),
  middleDistal: createEmptyPose(),
  middleTip: createEmptyPose(),
  ringMetacarpal: createEmptyPose(),
  ringProximal: createEmptyPose(),
  ringIntermediate: createEmptyPose(),
  ringDistal: createEmptyPose(),
  ringTip: createEmptyPose(),
  littleMetacarpal: createEmptyPose(),
  littleProximal: createEmptyPose(),
  littleIntermediate: createEmptyPose(),
  littleDistal: createEmptyPose(),
  littleTip: createEmptyPose(),
});

export type playerData = {
  id: string;
  name: string;
  roomId: string;
  isConnected: boolean;
  head: Pose;
  leftHand: HandJoints;
  rightHand: HandJoints;
};

export class PlayerData implements EntityBase<playerData> {
  entityType: EntityType = EntityType.PLAYERDATA;

  private items: Map<string, playerData> = new Map();

  createData(item: playerData): void {
    this.items.set(item.id, item);
  }

  readData(id: string): playerData | undefined {
    return this.items.get(id);
  }

  updateData(id: string, item: playerData): void {
    this.items.set(id, item);
  }

  deleteData(id: string): void {
    this.items.delete(id);
  }
}
