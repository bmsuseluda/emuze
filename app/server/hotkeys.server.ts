import { Sdl } from "@kmamal/sdl3";
import { gamepadManager } from "./gamepadManager.server/index.js";
import { isGameRunning } from "./gameIsRunning.server.js";
import { KeyInput, Kimetra } from "kimetra";
import {
  ApplicationHotkeys,
  Hotkey,
  HotkeyKeyboard,
  HotkeyOverwrites,
  hotkeysDefinition,
} from "../types/hotkeys.js";
import { AdvancedSettings } from "../types/jsonFiles/settings/advanced.js";

const kimetraSdlMapping = {
  F1: "f1",
  F2: "f2",
  F3: "f3",
  F4: "f4",
  F5: "f5",
  F6: "f6",
  F7: "f7",
  F8: "f8",
  F9: "f9",
  F10: "f10",
  F11: "f11",
  F12: "f12",
  ESCAPE: "escape",
  LCTRL: "ctrl",
  LSHIFT: "shift",
} satisfies Partial<Record<Sdl.Keyboard.ScancodeNames, KeyInput>>;

export const registerHotkeysOnGamepadEvents = (
  applicationHotkeys?: ApplicationHotkeys,
  hotkeyOverwrites?: HotkeyOverwrites,
) => {
  if (applicationHotkeys) {
    gamepadManager.addButtonDownEvent("inGame", async (event, controller) => {
      if (isGameRunning() && controller.buttons.back) {
        const kimetra = Kimetra();

        Object.keys(applicationHotkeys).forEach((hotkey) => {
          const { gamepadSdl, keyboard } = hotkeysDefinition[hotkey as Hotkey];
          if (event.button === gamepadSdl) {
            const hotkeyOverwrite = hotkeyOverwrites?.[hotkey as Hotkey];
            if (hotkeyOverwrite) {
              if (Array.isArray(hotkeyOverwrite)) {
                kimetra.pressHotkey(
                  hotkeyOverwrite.map((hotkeyO) => kimetraSdlMapping[hotkeyO]),
                );
              } else {
                kimetra.keyDown(kimetraSdlMapping[hotkeyOverwrite]);
              }
            } else {
              kimetra.keyDown(kimetraSdlMapping[keyboard]);
            }
          }
        });
      }
    });

    gamepadManager.addButtonUpEvent("inGame", (event, controller) => {
      if (isGameRunning() && controller.buttons.back) {
        const kimetra = Kimetra();

        kimetra.cleanup();
      }
    });
  }
};

export const triggerHotkeysOnStartup = ({
  hotkeysOnStartup: getHotkeyOnstartup,
  emulatorSettings,
}: {
  hotkeysOnStartup?: ({
    emulatorSettings,
  }: {
    emulatorSettings?: AdvancedSettings;
  }) => HotkeyKeyboard[];
  emulatorSettings?: AdvancedSettings;
}) => {
  const hotkeysOnStartup = getHotkeyOnstartup?.({ emulatorSettings });
  if (hotkeysOnStartup?.at(0)) {
    setTimeout(() => {
      if (isGameRunning()) {
        const kimetra = Kimetra();
        hotkeysOnStartup.forEach((hotkeyOnStartup) => {
          kimetra.keyDown(kimetraSdlMapping[hotkeyOnStartup]);
        });
        kimetra.cleanup();
      }
    }, 10000);
  }
};
