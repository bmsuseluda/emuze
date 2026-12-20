import type { ChildProcess } from "node:child_process";

export let gameIsRunningChildProcess: ChildProcess | undefined;
export let closeGameTriggered: boolean | undefined;

export const setGameIsRunningChildProcess = (childProcess?: ChildProcess) => {
  gameIsRunningChildProcess = childProcess;
};

export const setCloseGameTriggered = (closeGameTriggeredNew: boolean) => {
  closeGameTriggered = closeGameTriggeredNew;
};

export const isGameRunning = () =>
  gameIsRunningChildProcess && !gameIsRunningChildProcess.killed;
