import type { Sdl } from "@kmamal/sdl";
import type { Sdl as Sdl3 } from "@kmamal/sdl3";

export interface GamepadData {
  gamepadType: GamepadType;
  buttonId: ButtonId;
  eventType: "buttonDown" | "buttonUp";
}

export type GamepadType = "Nintendo" | "XBox" | "PlayStation" | "Steam";

// TODO: use SDL3 names
export type ButtonId =
  | "dpadUp"
  | "dpadDown"
  | "dpadLeft"
  | "dpadRight"
  | "a"
  | "b"
  | "x"
  | "y"
  | "guide"
  | "back"
  | "start"
  | "leftStick"
  | "rightStick"
  | "leftShoulder"
  | "rightShoulder"
  | "paddle1"
  | "paddle2"
  | "paddle3"
  | "paddle4"
  | "leftTrigger"
  | "rightTrigger"
  | "leftStickUp"
  | "leftStickDown"
  | "leftStickLeft"
  | "leftStickRight"
  | "rightStickUp"
  | "rightStickDown"
  | "rightStickLeft"
  | "rightStickRight";

export const sdlGamepadEmuzeButtonIdMapping: Record<
  Sdl3.Gamepad.Button,
  ButtonId
> = {
  dpadUp: "dpadUp",
  dpadDown: "dpadDown",
  dpadLeft: "dpadLeft",
  dpadRight: "dpadRight",
  guide: "guide",
  back: "back",
  start: "start",
  leftStick: "leftStick",
  rightStick: "rightStick",
  leftShoulder: "leftShoulder",
  rightShoulder: "rightShoulder",
  south: "a",
  east: "b",
  west: "x",
  north: "y",
  rightPaddle1: "paddle1",
  leftPaddle1: "paddle2",
  rightPaddle2: "paddle3",
  leftPaddle2: "paddle4",
  misc1: "guide",
  misc2: "guide",
  misc3: "guide",
  misc4: "guide",
  misc5: "guide",
  misc6: "guide",
  touchpad: "guide",
};

export type EmuzeButtonId = Exclude<
  ButtonId,
  "guide" | "paddle1" | "paddle2" | "paddle3" | "paddle4"
>;

export const keyboardMapping = {
  dpadUp: "T",
  dpadDown: "G",
  dpadLeft: "F",
  dpadRight: "H",
  a: "J",
  b: "K",
  x: "U",
  y: "I",
  back: "BACKSPACE",
  start: "RETURN",
  leftStick: "X",
  rightStick: "RSHIFT",
  leftShoulder: "L",
  rightShoulder: "O",
  leftTrigger: "8",
  rightTrigger: "9",
  leftStickUp: "W",
  leftStickDown: "S",
  leftStickLeft: "A",
  leftStickRight: "D",
  rightStickUp: "UP",
  rightStickDown: "DOWN",
  rightStickLeft: "LEFT",
  rightStickRight: "RIGHT",
} satisfies Record<EmuzeButtonId, Sdl.Keyboard.ScancodeNames>;

export const keyboardMappingNintendo = {
  ...keyboardMapping,
  a: keyboardMapping.b,
  b: keyboardMapping.a,
  x: keyboardMapping.y,
  y: keyboardMapping.x,
} satisfies Record<EmuzeButtonId, Sdl.Keyboard.ScancodeNames>;

export const getGamepadButtonEventName = (buttonId: ButtonId) =>
  `gamepadonbutton${buttonId.toLowerCase()}press`;

/**
 * check all devices until sdlIndex (current index) for name. count how much and return accordingly
 *
 * @returns number starts with 0
 */
export const getNameIndex = (
  name: string,
  sdlIndex: number,
  devices: { name: string | null }[],
) => {
  let nameCount = 0;
  for (let index = 0; index < sdlIndex; index++) {
    if (devices[index].name === name) {
      nameCount++;
    }
  }

  return nameCount;
};

const xinputControllerTypes: (
  Sdl.Controller.ControllerType | Sdl3.Gamepad.GamepadType
)[] = ["xbox360", "xboxOne", null];
export const isXinputController = (
  controllerType:
    Sdl.Controller.ControllerType | Sdl3.Gamepad.GamepadType | null,
) => xinputControllerTypes.includes(controllerType);

const dinputControllerTypes: Set<Sdl.Controller.ControllerType> = new Set([
  "ps3",
  "ps4",
  "ps5",
]);
export const isDinputController = (
  controllerType: Sdl.Controller.ControllerType | null,
) => dinputControllerTypes.has(controllerType);

export const isPs3Controller = ({
  type,
}: Sdl.Controller.Device | Sdl3.Gamepad.Device) => type === "ps3";

export const isPs4Controller = ({ type }: Sdl.Controller.Device) =>
  type === "ps4";

export const isGamecubeController = (controllerName: string) =>
  controllerName.toLowerCase().includes("gamecube");

export const isSteamDeckController = ({
  vendor,
  product,
  name,
}: Sdl.Joystick.Device | Sdl3.Joystick.Device) =>
  vendor === steamDeckJoystick.vendor &&
  (product === steamDeckJoystick.product || !!name?.startsWith("Steam Deck"));

export const isSteamDeckControllerAlternative = ({
  vendor,
  product,
  name,
}: Sdl.Joystick.Device | Sdl3.Joystick.Device) =>
  vendor === steamDeckJoystick.vendor &&
  (product === steamDeckAlternativeJoystick.product ||
    !!name?.startsWith("Steam Deck"));

const findIndex = <T extends unknown>(
  array: T[],
  predicate: (value: T, index: number, obj: T[]) => unknown,
): number | null => {
  const result = array.findIndex(predicate);
  if (result >= 0) {
    return result;
  }

  return null;
};

export const sortSteamDeckLast = <
  T extends Sdl.Joystick.Device[] | Sdl3.Joystick.Device[],
>(
  joysticks: T,
): T => {
  const steamDeckIndex =
    findIndex(joysticks, isSteamDeckController) ||
    findIndex(joysticks, isSteamDeckControllerAlternative);

  if (steamDeckIndex !== null) {
    const steamDeckController = joysticks[steamDeckIndex];
    return [
      ...joysticks.slice(0, steamDeckIndex),
      ...joysticks.slice(steamDeckIndex + 1),
      steamDeckController,
    ] as T;
  }

  return joysticks;
};

export const isN64Controller = ({
  guid,
  vendor,
  product,
  name,
}: Sdl.Joystick.Device | Sdl3.Joystick.Device) =>
  guid === gamepadN64.guid ||
  (vendor === gamepadN64.vendor && product === gamepadN64.product) ||
  !!name?.includes("N64");

export type SdlButtonId =
  | "a"
  | "b"
  | "x"
  | "y"
  | "back"
  | "start"
  | "guide"
  | "dpdown"
  | "dpleft"
  | "dpright"
  | "dpup"
  | "leftshoulder"
  | "rightshoulder"
  | "lefttrigger"
  | "righttrigger"
  | "leftstick"
  | "rightstick"
  | "leftx"
  | "lefty"
  | "rightx"
  | "righty"
  | "+rightx"
  | "+righty"
  | "-rightx"
  | "-righty";

export const emuzeToSdlButtonId: Record<
  EmuzeButtonId,
  { sdlButtonId: SdlButtonId; qualifier?: "+" | "-" }
> = {
  dpadUp: {
    sdlButtonId: "dpup",
  },
  dpadDown: {
    sdlButtonId: "dpdown",
  },
  dpadLeft: {
    sdlButtonId: "dpleft",
  },
  dpadRight: {
    sdlButtonId: "dpright",
  },
  a: {
    sdlButtonId: "a",
  },
  b: {
    sdlButtonId: "b",
  },
  x: {
    sdlButtonId: "x",
  },
  y: {
    sdlButtonId: "y",
  },
  back: {
    sdlButtonId: "back",
  },
  start: {
    sdlButtonId: "start",
  },
  leftStick: {
    sdlButtonId: "leftstick",
  },
  rightStick: {
    sdlButtonId: "rightstick",
  },
  leftShoulder: {
    sdlButtonId: "leftshoulder",
  },
  rightShoulder: {
    sdlButtonId: "rightshoulder",
  },
  leftTrigger: {
    sdlButtonId: "lefttrigger",
    qualifier: "+",
  },
  rightTrigger: {
    sdlButtonId: "righttrigger",
    qualifier: "+",
  },
  leftStickUp: {
    sdlButtonId: "lefty",
    qualifier: "-",
  },
  leftStickDown: {
    sdlButtonId: "lefty",
    qualifier: "+",
  },
  leftStickLeft: {
    sdlButtonId: "leftx",
    qualifier: "-",
  },
  leftStickRight: {
    sdlButtonId: "leftx",
    qualifier: "+",
  },
  rightStickUp: {
    sdlButtonId: "righty",
    qualifier: "-",
  },
  rightStickDown: {
    sdlButtonId: "righty",
    qualifier: "+",
  },
  rightStickLeft: {
    sdlButtonId: "rightx",
    qualifier: "-",
  },
  rightStickRight: {
    sdlButtonId: "rightx",
    qualifier: "+",
  },
};

export type SdlButtonMapping = Partial<Record<SdlButtonId, string>>;

export const getButtonIndex = (
  mappingObject: SdlButtonMapping,
  buttonId: SdlButtonId,
): string | undefined =>
  mappingObject[buttonId]
    ?.replace("b", "")
    .replace("a", "")
    .replace("h", "")
    .replace("~", "")
    .replace("+", "")
    .replace("-", "");

export const isAnalog = (
  mappingObject: SdlButtonMapping,
  sdlButtonId: SdlButtonId,
) => mappingObject[sdlButtonId]?.includes("a");

type AxisValue = "+" | "-" | "-+" | undefined;

export const getAxis = (
  mappingObject: SdlButtonMapping,
  sdlButtonId: SdlButtonId,
): AxisValue => {
  const mapping = mappingObject[sdlButtonId];

  if (mapping) {
    if (mapping.includes("-") && mapping.includes("+")) {
      return "-+";
    }
    if (mapping.includes("-")) {
      return "-";
    }
    if (mapping.includes("+")) {
      return "+";
    }
  }

  return undefined;
};

export const isDpadHat = (
  mappingObject: SdlButtonMapping,
  sdlButtonId: SdlButtonId,
) => mappingObject[sdlButtonId]?.includes("h");

/**
 *
 * @param sdlMapping "030000004c050000c405000000010000,PS4 Controller,platform:Windows,a:b1,b:b2,back:b8,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,guide:b12,leftshoulder:b4,leftstick:b10,lefttrigger:a3,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b11,righttrigger:a4,rightx:a2,righty:a5,start:b9,x:b0,y:b3,"
 */
export const createSdlMappingObject = (sdlMapping: string): SdlButtonMapping =>
  sdlMapping
    .split(",")
    .reduce<SdlButtonMapping>((accumulator, currentValue) => {
      if (currentValue.includes(":")) {
        const [key, value] = currentValue.split(":");
        accumulator[key as SdlButtonId] = value;
      }
      return accumulator;
    }, {});

export const eightBitDoPro2DinputJoystick = {
  id: 6,
  name: "8BitDo Pro 2",
  path: "/dev/input/event22",
  type: "gamecontroller",
  guid: "0300f837de280000ff11000001000000",
  vendor: 11720,
  product: 24582,
  version: 1,
  player: 2,
} satisfies Sdl.Joystick.Device;

export const eightBitDoPro2Dinput = {
  ...eightBitDoPro2DinputJoystick,
  name: "Steam Virtual Gamepad",
  type: null,
  mapping:
    "0300f837de280000ff11000001000000,Steam Virtual Gamepad,a:b0,b:b1,back:b6,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,guide:b8,leftshoulder:b4,leftstick:b9,lefttrigger:a2,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b10,righttrigger:a5,rightx:a3,righty:a4,start:b7,x:b2,y:b3,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const eightBitDoPro2Joystick = {
  id: 2,
  type: "gamecontroller",
  name: "Xbox One S Controller",
  path: "/dev/input/event19",
  guid: "050095ac5e040000e002000003090000",
  vendor: 1118,
  product: 736,
  version: 2307,
  player: 2,
} satisfies Sdl.Joystick.Device;

export const eightBitDoPro2 = {
  ...eightBitDoPro2Joystick,
  type: "xboxOne",
  name: "Xbox One Wireless Controller",
  mapping:
    "050095ac5e040000e002000003090000,Xbox One Wireless Controller,a:b0,b:b1,back:b6,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,guide:b10,leftshoulder:b4,leftstick:b8,lefttrigger:a2,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b9,righttrigger:a5,rightx:a3,righty:a4,start:b7,x:b2,y:b3,",
} satisfies Sdl.Controller.Device;

export const steamDeckJoystick = {
  id: 0,
  type: "gamecontroller",
  name: "Steam Deck Controller",
  path: "/dev/input/event6",
  guid: "030079f6de280000ff11000001000000",
  vendor: 10462,
  product: 4613,
  version: 1,
  player: 0,
} satisfies Sdl.Joystick.Device;

/**
 * In some szenarios the Steam Deck Controller will be mapped this way.
 * In some szenarios another Steam Input Gamepad will be mapped this way besides the usual Steam Deck Controller mapping.
 */
export const steamDeckAlternativeJoystick = {
  ...steamDeckJoystick,
  name: "Microsoft X-Box 360 pad 0",
  path: "/dev/input/event19",
  product: 4607,
} satisfies Sdl.Joystick.Device;

/**
 * This is the SDL definition of the internal gamepad of the Steam Deck
 */
export const steamDeck = {
  ...steamDeckJoystick,
  type: "virtual",
  name: "Steam Virtual Gamepad",
  mapping:
    "030079f6de280000ff11000001000000,Steam Virtual Gamepad,a:b0,b:b1,back:b6,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,guide:b8,leftshoulder:b4,leftstick:b9,lefttrigger:a2,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b10,righttrigger:a5,rightx:a3,righty:a4,start:b7,x:b2,y:b3,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const steamControllerJoystick = {
  id: 2,
  name: "#SettingsController_SteamController",
  path: "/dev/input/event29",
  type: "gamecontroller",
  guid: "0300f837de280000ff11000001000000",
  vendor: 10462,
  product: 4866,
  version: 1,
  player: 2,
} satisfies Sdl.Joystick.Device;

export const steamController = {
  ...steamControllerJoystick,
  type: null,
  name: "Steam Virtual Gamepad",
  mapping:
    "0300f837de280000ff11000001000000,Steam Virtual Gamepad,a:b0,b:b1,back:b6,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,guide:b8,leftshoulder:b4,leftstick:b9,lefttrigger:a2,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b10,righttrigger:a5,rightx:a3,righty:a4,start:b7,x:b2,y:b3,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const gamepadN64 = {
  id: 0,
  name: "NSO N64 Controller",
  path: "/dev/input/event27",
  type: null,
  guid: "05001c5e7e0500001920000001800000",
  vendor: 1406,
  product: 8217,
  version: 32769,
  player: 0,
  mapping:
    "05001c5e7e0500001920000001800000,NSO N64 Controller,+rightx:b2,+righty:b3,-rightx:b4,-righty:b10,a:b0,b:b1,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,guide:b12,leftshoulder:b6,lefttrigger:b8,leftx:a0,lefty:a1,misc1:b5,rightshoulder:b7,righttrigger:b9,start:b11,platform:Linux,crc:5e1c,",
} satisfies Sdl.Controller.Device;

export const gamepadPs4Joystick = {
  id: 1,
  name: "PS4 Controller",
  path: "/dev/hidraw1",
  type: "gamecontroller",
  // guid: "05008fe54c050000c405000000006800", with sdl3
  guid: "03008fe54c050000c405000000006800",
  vendor: 1356,
  product: 1476,
  version: null,
  player: 1,
} satisfies Sdl.Joystick.Device;

export const gamepadPs4 = {
  ...gamepadPs4Joystick,
  name: "PS4 Controller",
  type: "ps4",
  mapping:
    "03008fe54c050000c405000000006800,*,a:b0,b:b1,back:b4,dpdown:b12,dpleft:b13,dpright:b14,dpup:b11,guide:b5,leftshoulder:b9,leftstick:b7,lefttrigger:a4,leftx:a0,lefty:a1,rightshoulder:b10,rightstick:b8,righttrigger:a5,rightx:a2,righty:a3,start:b6,x:b2,y:b3,touchpad:b15,crc:e58f,",
} satisfies Sdl.Controller.Device;

export const gamepadPs3Joystick = {
  id: 2,
  name: "PS3 Controller",
  path: "/dev/input/event28",
  type: "gamecontroller",
  guid: "0500f9d24c0500006802000000800000",
  vendor: 1356,
  product: 616,
  version: 32768,
  player: 0,
} satisfies Sdl.Joystick.Device;

export const gamepadPs3 = {
  ...gamepadPs3Joystick,
  name: "PS3 Controller",
  type: "ps3",
  mapping:
    "0500f9d24c0500006802000000800000,PS3 Controller,a:b0,b:b1,back:b8,dpdown:b14,dpleft:b15,dpright:b16,dpup:b13,guide:b10,leftshoulder:b4,leftstick:b11,lefttrigger:a2,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b12,righttrigger:a5,rightx:a3,righty:a4,start:b9,x:b3,y:b2,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const gamepadGamecubeNso = {
  id: 0,
  name: "NSO GameCube Controller",
  path: "/dev/input/event19",
  type: null,
  guid: "030046457e0500007320000011010000",
  vendor: 1406,
  product: 8307,
  version: 273,
  player: 0,
  mapping:
    "030046457e0500007320000011010000,NSO GameCube Controller,a:b1,b:b3,dpdown:b8,dpleft:b10,dpright:b9,dpup:b11,guide:b16,leftshoulder:b13,lefttrigger:b12,leftx:a0,lefty:a1~,rightshoulder:b5,righttrigger:b4,rightx:a2,righty:a3~,start:b6,x:b0,y:b2,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const gamecubeAdapter = {
  id: 5,
  name: "Mayflash GameCube Adapter",
  path: "/dev/input/event5",
  guid: "0300767a790000004318000010010000",
  type: null,
  vendor: 121,
  product: 6211,
  version: 272,
  player: 5,
  mapping:
    "0300767a790000004318000010010000,Mayflash GameCube Adapter,a:b1,b:b0,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,dpup:h0.1,lefttrigger:a3,leftx:a0,lefty:a1,rightshoulder:b7,righttrigger:a4,rightx:a5,righty:a2,start:b9,x:b2,y:b3,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const nsoNes = {
  id: 6,
  name: "NSO NES Controller",
  path: "/dev/input/event27",
  type: null,
  guid: "0500a7a57e0500000720000001800000",
  vendor: 1406,
  product: 8199,
  version: 32769,
  player: 0,
  mapping:
    "0500a7a57e0500000720000001800000,NSO NES Controller,a:b0,b:b1,back:b4,start:b5,leftshoulder:b2,rightshoulder:b3,dpup:h0.1,dpdown:h0.4,dpleft:h0.8,dpright:h0.2,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const xbox360Joystick = {
  id: 4,
  name: "Xbox 360 Wireless Controller",
  path: "/dev/input/event256",
  type: "gamecontroller",
  guid: "0300a81c5e040000a102000000010000",
  vendor: 1118,
  product: 673,
  version: 256,
  player: 4,
} satisfies Sdl.Joystick.Device;

export const xbox360 = {
  ...xbox360Joystick,
  name: "Xbox 360 Controller",
  type: "xbox360",
  mapping:
    "0300a81c5e040000a102000000010000,Xbox 360 Controller,a:b0,b:b1,back:b6,dpdown:b14,dpleft:b11,dpright:b12,dpup:b13,guide:b8,leftshoulder:b4,leftstick:b9,lefttrigger:a2,leftx:a0,lefty:a1,rightshoulder:b5,rightstick:b10,righttrigger:a5,rightx:a3,righty:a4,start:b7,x:b2,y:b3,platform:Linux,",
} satisfies Sdl.Controller.Device;

export const retroShooterReaper = {
  id: 0,
  name: "3AGAME 3A-3H Retro Shooter 1",
  path: "/dev/input/event24",
  type: null,
  guid: "0300c31d830400005057000011010000",
  vendor: 1155,
  product: 22352,
  version: 273,
  player: null,
} satisfies Sdl.Joystick.Device;

const lightgunNames = ["Retro Shooter", "Sinden", "GUN4IR"];

export const isLightgunConnected = (
  joysticks: Sdl.Joystick.Device[] | Sdl3.Joystick.Device[],
) =>
  !!joysticks.find(
    ({ name }) =>
      !!lightgunNames.find((lightgunName) =>
        name?.toLowerCase().includes(lightgunName.toLowerCase()),
      ),
  );

export const removeVendorFromGuid = (guid: string): string =>
  guid.substring(0, 4) + "0000" + guid.substring(8);
