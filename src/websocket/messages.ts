import type { HandJoints, Pose, playerData } from "../datas/Player_data";

export type ClientMessage =
  | { type: "join"; roomId: string; name: string }
  | { type: "update"; head: Pose; leftHand: HandJoints; rightHand: HandJoints }
  | { type: "leave" };

export type ServerMessage =
  | { type: "joined"; player: playerData }
  | { type: "playerUpdated"; player: playerData }
  | { type: "playerLeft"; playerId: string };
