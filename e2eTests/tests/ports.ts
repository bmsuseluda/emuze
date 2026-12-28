export type TestName =
  "default" | "defaultWithLastPlayed" | "initial" | "wrongRomsPath";

export const ports: Record<TestName, number> = {
  default: 3001,
  defaultWithLastPlayed: 3003,
  initial: 3004,
  wrongRomsPath: 3007,
};
