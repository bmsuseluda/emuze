import kill from "tree-kill";
import { log } from "./debug.server.js";
import { importElectron } from "./importElectron.server.js";
import { gamepadManager } from "./gamepadManager.server/index.js";
import {
  gameIsRunningChildProcess,
  isGameRunning,
  setCloseGameTriggered,
} from "./gameIsRunning.server.js";
import { hotkeysDefinition } from "../types/hotkeys.js";

const killChildProcess = () => {
  log("debug", "kill process");

  // signal needs to kill a process without an error message and settings done in the emulator need to be saved
  // https://man7.org/linux/man-pages/man7/signal.7.html
  if (isGameRunning() && gameIsRunningChildProcess?.pid) {
    setCloseGameTriggered(true);
    kill(gameIsRunningChildProcess.pid, "SIGHUP" as NodeJS.Signals, (err) => {
      setTimeout(() => {
        setCloseGameTriggered(false);
      }, 10000);
      if (err) {
        log("error", "Failed to kill process:", err);
      }
    });
  }
};

const registerCloseGameOnGamepadEvent = () => {
  gamepadManager.addButtonUpEvent("closeGame", (event, controller) => {
    if (isGameRunning() && controller.buttons.back) {
      log("debug", "buttons", event.button);

      if (event.button === hotkeysDefinition["Close Game"].gamepadSdl) {
        killChildProcess();
      }
    }
  });
};

registerCloseGameOnGamepadEvent();

export const registerCloseGameOnKeyboardEvent = () => {
  const electron = importElectron();

  electron?.globalShortcut?.register("Escape", () => {
    killChildProcess();
  });
};

export const unregisterCloseGameOnKeyboardEvent = () => {
  const electron = importElectron();
  electron?.globalShortcut?.unregister("Escape");
};
