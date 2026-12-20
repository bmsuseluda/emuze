import type { Sdl, Events } from "@kmamal/sdl3";
import sdl3 from "@kmamal/sdl3";
import { log } from "../debug.server.js";
import {
  eightBitDoPro2,
  eightBitDoPro2Dinput,
  gamecubeAdapter,
  gamepadN64,
  gamepadPs4,
  type GamepadType,
} from "../../types/gamepad.js";
import { getJoystickFromControllerSdl3 } from "../gamepad.server.js";

type ButtonUpEventFunction = (
  event: Events.Gamepad.ButtonUp,
  controller: Sdl.Gamepad.GamepadInstance,
  gamepadType: GamepadType,
) => void;

type ButtonDownEventFunction = (
  event: Events.Gamepad.ButtonDown,
  controller: Sdl.Gamepad.GamepadInstance,
  gamepadType: GamepadType,
) => void;

export type AxisMotionEventFunction = (
  event: Events.Gamepad.AxisMotion,
  controller: Sdl.Gamepad.GamepadInstance,
  gamepadType: GamepadType,
) => void;

class GamepadManager {
  buttonUpEvents: Record<string, ButtonUpEventFunction> = {};
  buttonDownEvents: Record<string, ButtonDownEventFunction> = {};
  axisMotionEvents: Record<string, AxisMotionEventFunction> = {};

  constructor() {
    log("info", "sdl version", sdl3.info.version);
    sdl3.gamepad.on("deviceAdd", (event) => {
      this.registerEventsForDevice(event.device);
    });

    const devices = sdl3.gamepad.devices;
    if (devices.length > 0) {
      devices.forEach((device) => {
        this.registerEventsForDevice(device);
      });
    }
  }

  private registerEventsForDevice(device: Sdl.Gamepad.Device) {
    const joystick = getJoystickFromControllerSdl3(device);
    log("debug", "registerEvents", device, joystick?.name);

    try {
      const controller = sdl3.gamepad.openDevice(device);
      const gamepadType = this.getGamepadType(device, joystick);

      controller.on("buttonUp", (event) => {
        Object.values(this.buttonUpEvents).forEach((eventFunction) => {
          eventFunction(event, controller, gamepadType);
        });
      });

      controller.on("buttonDown", (event) => {
        Object.values(this.buttonDownEvents).forEach((eventFunction) => {
          eventFunction(event, controller, gamepadType);
        });
      });

      controller.on("axisMotion", (event) => {
        Object.values(this.axisMotionEvents).forEach((eventFunction) => {
          eventFunction(event, controller, gamepadType);
        });
      });
    } catch (error) {
      log("error", "openDevice", device, error);
    }
  }

  public addButtonUpEvent(id: string, eventFunction: ButtonUpEventFunction) {
    if (!this.buttonUpEvents[id]) {
      this.buttonUpEvents[id] = eventFunction;
    }
  }

  public addButtonDownEvent(
    id: string,
    eventFunction: ButtonDownEventFunction,
  ) {
    if (!this.buttonDownEvents[id]) {
      this.buttonDownEvents[id] = eventFunction;
    }
  }

  public addAxisMotionEvent(
    id: string,
    eventFunction: AxisMotionEventFunction,
  ) {
    if (!this.axisMotionEvents[id]) {
      this.axisMotionEvents[id] = eventFunction;
    }
  }

  sf30pro = { vendor: 11720, product: 24576 };
  f30 = { vendor: 11720, product: 43793 };

  private isOneOf = (
    gamepads: Pick<Sdl.Gamepad.Device, "vendor" | "product">[],
    actualGamepad: Sdl.Gamepad.Device | Sdl.Joystick.Device,
  ) => {
    const { vendor, product } = actualGamepad;

    return gamepads.find(
      (gamepad) => gamepad.vendor === vendor && gamepad.product === product,
    );
  };

  getGamepadType = (
    controller: Sdl.Gamepad.Device,
    joystick?: Sdl.Joystick.Device,
  ): GamepadType => {
    if (controller.type) {
      switch (controller.type) {
        case "ps3":
        case "ps4":
        case "ps5": {
          return "PlayStation";
        }
        case "nintendoSwitchJoyconLeft":
        case "nintendoSwitchJoyconRight":
        case "nintendoSwitchJoyconPair":
        case "nintendoSwitchPro":
        case "gamecube": {
          return "Nintendo";
        }
        case "steam": {
          return "Steam";
        }
      }
    }

    const gamepad = joystick || controller;

    if (
      this.isOneOf(
        [
          eightBitDoPro2,
          eightBitDoPro2Dinput,
          gamecubeAdapter,
          this.sf30pro,
          this.f30,
        ],
        gamepad,
      )
    ) {
      return "Nintendo";
    }

    switch (gamepad.vendor) {
      case gamepadN64.vendor: {
        return "Nintendo";
      }
      case gamepadPs4.vendor: {
        return "PlayStation";
      }
      default:
        return "XBox";
    }
  };
}

export const gamepadManager = new GamepadManager();
