import { Sdl } from "@kmamal/sdl3";
import { GamepadType } from "./gamepad.js";

export const hotkeyOrder = [
  "Emulator Menu",
  "Close Game",
  "Save State",
  "Load State",
  "Rewind",
  "Fast Forward",
  "Fullscreen",
  "Swap Screen",
] as const;

export type Hotkey = (typeof hotkeyOrder)[number];

export const hotkeyActivateButton: Sdl.Gamepad.Button = "back";

export type ApplicationHotkeys = Partial<Record<Hotkey, string>>;

export type HotkeyOverwrites = Partial<
  Record<Hotkey, HotkeyKeyboard | HotkeyKeyboard[]>
>;

export type InputDevice = "keyboard" | GamepadType;

type Extends<T, U extends T> = U;
export type HotkeyKeyboard = Extends<
  Sdl.Keyboard.ScancodeNames,
  | "F1"
  | "F2"
  | "F3"
  | "F4"
  | "F5"
  | "F6"
  | "F7"
  | "F8"
  | "F9"
  | "F10"
  | "F11"
  | "F12"
  | "ESCAPE"
  | "LCTRL"
  | "LSHIFT"
>;

export interface HotkeyDefintion extends Record<InputDevice, string> {
  keyboard: HotkeyKeyboard;
  XBox: string;
  PlayStation: string;
  Nintendo: string;
  gamepadSdl: Sdl.Gamepad.Button;
}

type HotkeysDefinition = Record<Hotkey, HotkeyDefintion>;

export const hotkeysDefinition = {
  "Close Game": {
    keyboard: "ESCAPE",
    XBox: "View + A",
    Steam: "View + A",
    PlayStation: "Share + Cross",
    Nintendo: "Select (-) + B",
    gamepadSdl: "south",
  },
  "Emulator Menu": {
    keyboard: "F2",
    XBox: "View + Y",
    Steam: "View + Y",
    PlayStation: "Share + Triangle",
    Nintendo: "Select (-) + X",
    gamepadSdl: "north",
  },
  "Save State": {
    keyboard: "F1",
    XBox: "View + LB",
    Steam: "View + L1",
    PlayStation: "Share + L1",
    Nintendo: "Select (-) + L",
    gamepadSdl: "leftShoulder",
  },
  "Load State": {
    keyboard: "F3",
    XBox: "View + RB",
    Steam: "View + R1",
    PlayStation: "Share + R1",
    Nintendo: "Select (-) + R",
    gamepadSdl: "rightShoulder",
  },
  Rewind: {
    keyboard: "F4",
    XBox: "View + X",
    Steam: "View + X",
    PlayStation: "Share + Square",
    Nintendo: "Select (-) + Y",
    gamepadSdl: "west",
  },
  "Fast Forward": {
    keyboard: "F5",
    XBox: "View + B",
    Steam: "View + B",
    PlayStation: "Share + Circle",
    Nintendo: "Select (-) + A",
    gamepadSdl: "east",
  },
  Fullscreen: {
    keyboard: "F11",
    XBox: "View + Menu",
    Steam: "View + Menu",
    PlayStation: "Share + Options",
    Nintendo: "Select (-) + Start (+)",
    gamepadSdl: "start",
  },
  "Swap Screen": {
    keyboard: "F6",
    XBox: "View + RS",
    Steam: "View + R3",
    PlayStation: "Share + R3",
    Nintendo: "Select (-) + Right Stick",
    gamepadSdl: "rightStick",
  },
} satisfies HotkeysDefinition;
