import { describe, expect, it } from "bun:test";
import {
  PlayerData,
  type HandJoints,
  type Pose,
  type playerData,
} from "../src/datas/Player_data";
import { EntityType } from "../src/enums/entityType";

const zeroPose = (): Pose => ({
  position: { x: 0, y: 0, z: 0 },
  rotation: { x: 0, y: 0, z: 0, w: 1 },
});

const zeroHandJoints = (): HandJoints => ({
  wrist: zeroPose(),
  palm: zeroPose(),
  thumbMetacarpal: zeroPose(),
  thumbProximal: zeroPose(),
  thumbDistal: zeroPose(),
  thumbTip: zeroPose(),
  indexMetacarpal: zeroPose(),
  indexProximal: zeroPose(),
  indexIntermediate: zeroPose(),
  indexDistal: zeroPose(),
  indexTip: zeroPose(),
  middleMetacarpal: zeroPose(),
  middleProximal: zeroPose(),
  middleIntermediate: zeroPose(),
  middleDistal: zeroPose(),
  middleTip: zeroPose(),
  ringMetacarpal: zeroPose(),
  ringProximal: zeroPose(),
  ringIntermediate: zeroPose(),
  ringDistal: zeroPose(),
  ringTip: zeroPose(),
  littleMetacarpal: zeroPose(),
  littleProximal: zeroPose(),
  littleIntermediate: zeroPose(),
  littleDistal: zeroPose(),
  littleTip: zeroPose(),
});

const buildPlayer = (overrides: Partial<playerData> = {}): playerData => ({
  id: "1",
  name: "Player 1",
  roomId: "room-1",
  isConnected: true,
  head: zeroPose(),
  leftHand: zeroHandJoints(),
  rightHand: zeroHandJoints(),
  ...overrides,
});

describe("PlayerData", () => {
  it("should have entityType PLAYERDATA", () => {
    const repository = new PlayerData();

    expect(repository.entityType).toBe(EntityType.PLAYERDATA);
  });

  it("createData should store the player", () => {
    const repository = new PlayerData();
    const player = buildPlayer();

    repository.createData(player);

    expect(repository.readData(player.id)).toEqual(player);
  });

  it("readData should return undefined for unknown id", () => {
    const repository = new PlayerData();

    expect(repository.readData("unknown")).toBeUndefined();
  });

  it("updateData should replace the stored player, including hand joints", () => {
    const repository = new PlayerData();
    const player = buildPlayer();
    repository.createData(player);

    const updated = buildPlayer({
      rightHand: {
        ...zeroHandJoints(),
        indexTip: {
          position: { x: 0.1, y: 0.2, z: 0.3 },
          rotation: { x: 0, y: 0, z: 0, w: 1 },
        },
      },
    });
    repository.updateData(player.id, updated);

    expect(repository.readData(player.id)).toEqual(updated);
  });

  it("deleteData should remove the player", () => {
    const repository = new PlayerData();
    const player = buildPlayer();
    repository.createData(player);

    repository.deleteData(player.id);

    expect(repository.readData(player.id)).toBeUndefined();
  });
});
