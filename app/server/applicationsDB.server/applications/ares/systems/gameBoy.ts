import { readAdvanced } from "../../../../settings.server.js";
import { Application } from "../../../types.js";
import { ares, getSharedAresOptionParams, shaderLcdSetting } from "../index.js";
import { getSystemGamepadButtonReset } from "../systemSpecificGamepadReset.js";
import { aresGameBoyColor, gameBoyColorSystemName } from "./gameBoyColor.js";

export const getGameboyGamepadReset = () => {
  const getGameboyButtonReset = getSystemGamepadButtonReset(
    "GameBoy/Input/Game.Boy",
    "Controls",
  );

  return [
    ...getGameboyButtonReset({ buttonId: "Left" }),
    ...getGameboyButtonReset({ buttonId: "Right" }),
    ...getGameboyButtonReset({ buttonId: "Up" }),
    ...getGameboyButtonReset({ buttonId: "Down" }),

    ...getGameboyButtonReset({ buttonId: "A" }),
    ...getGameboyButtonReset({ buttonId: "B" }),

    ...getGameboyButtonReset({ buttonId: "Select" }),
    ...getGameboyButtonReset({ buttonId: "Start" }),

    ...getGameboyButtonReset({ buttonId: "Rumble" }),
  ];
};

export const gameBoySystemName = "Game Boy";

export const aresGameBoy: Application = {
  ...ares,
  fileExtensions: aresGameBoyColor.fileExtensions,
  createOptionParams: (props) => [
    ...getSharedAresOptionParams(props),
    ...["--system", gameBoySystemName],
    ...getGameboyGamepadReset(),
  ],
  settings: {
    ...ares.settings,
    ...shaderLcdSetting,
  },
};

export const isGbcForGb = () => {
  const gbc =
    readAdvanced()?.["nintendogameboy"]?.emulator === gameBoyColorSystemName;

  return gbc;
};
