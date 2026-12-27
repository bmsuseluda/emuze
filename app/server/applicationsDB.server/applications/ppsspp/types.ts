import type { EmuzeButtonId } from "../../../../types/gamepad.js";

export type PpssppButtonId = Exclude<EmuzeButtonId, "leftStick" | "rightStick">;
