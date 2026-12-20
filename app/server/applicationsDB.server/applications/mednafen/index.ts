import type { Application, OptionParamFunction } from "../../types.js";
import { isWindows } from "../../../operationsystem.server.js";
import nodepath from "node:path";
import { getVirtualGamepadsSaturn } from "./VirtualGamepadSaturn.js";
import { getVirtualGamepadsPcEngine } from "./VirtualGamepadPcEngine.js";
import { getKeyboardKey } from "./keyboardConfig.js";
import { applicationId, bundledPath } from "./definitions.js";
import { log } from "../../../debug.server.js";
import { bundledEmulatorsPathBase } from "../../../bundledEmulatorsPath.server.js";
import { homedir } from "node:os";
import { normalizeString } from "../../../igdb.server.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import { getControllersSdl3 } from "../../../gamepad.server.js";
import multitapGamesSaturn from "../../../../../fetchMetaData/multitapGames/segasaturn.json" with { type: "json" };
import { SystemSettings } from "../../../settings.server.js";
import { AdvancedSettings } from "../../../../types/jsonFiles/settings/advanced.js";
import {
  ApplicationHotkeys,
  Hotkey,
  hotkeysDefinition,
} from "../../../../types/hotkeys.js";

const hotkeys: ApplicationHotkeys = {
  "Fast Forward": "fast_forward",
  "Load State": "load_state",
  "Save State": "save_state",
  "Emulator Menu": "toggle_help",
  Fullscreen: "toggle_fs",
  Rewind: "state_rewind",
};

const getHotkeyParams = () =>
  Object.entries(hotkeys).flatMap(([key, value]) => [
    `-command.${value}`,
    getKeyboardKey(hotkeysDefinition[key as Hotkey].keyboard),
  ]);

const toggleRewindKey = "F6";

const getSharedMednafenOptionParams: OptionParamFunction = ({
  settings: {
    appearance: { fullscreen },
  },
}) => {
  const hotkeyActivateRewindToggle = [
    "-command.toggle_state_rewind",
    getKeyboardKey(toggleRewindKey),
  ];
  const fastForwardAsToggle = ["-fftoggle", "1"];
  const disabledHotkeys = [
    "-command.togglenetview",
    "",
    "-command.0",
    "",
    "-command.8",
    "",
    "-command.9",
    "",
    "-command.input_configc",
    "",
    "-command.input_config_abd",
    "",
  ];
  const soundDevice = !isWindows()
    ? ["-sound.device", "sexyal-literal-default"]
    : [];
  const setFullscreen = fullscreen ? ["-video.fs", "1"] : ["-video.fs", "0"];

  return [
    ...getHotkeyParams(),
    ...hotkeyActivateRewindToggle,
    ...["-analogthreshold", "25"],
    ...disabledHotkeys,
    ...soundDevice,
    ...setFullscreen,
    ...fastForwardAsToggle,
  ];
};

const getConfigFileBasePath = () =>
  isWindows()
    ? nodepath.join(bundledEmulatorsPathBase, applicationId)
    : nodepath.join(homedir(), `.${applicationId}`);

export const mednafen: Application = {
  id: applicationId,
  name: "Mednafen",
  fileExtensions: [".cue", ".zip"],
  configFile: {
    basePath: getConfigFileBasePath(),
    files: ["mednafen.cfg", "cheats", "firmware", "sav"],
  },
  defineEnvironmentVariables: () => {
    const environmentVariables: Record<string, string> = {
      ...sdlGameControllerConfig,
      SDL_ENABLE_SCREEN_KEYBOARD: "0",
    };

    if (isWindows()) {
      environmentVariables.MEDNAFEN_HOME = nodepath.dirname(
        nodepath.join(bundledEmulatorsPathBase, bundledPath),
      );
      environmentVariables.MEDNAFEN_NOPOPUPS = "1";
    }
    return environmentVariables;
  },
  createOptionParams: getSharedMednafenOptionParams,
  bundledPath,
  hotkeys,
  hotkeysOnStartup: ({ emulatorSettings }) => {
    const rewindActive = emulatorSettings?.rewind === "true";

    return rewindActive ? [toggleRewindKey] : [];
  },
};

const defaultShader = "none";
const defaultRewind = "false";

export const shaderSetting = {
  shader: {
    label: "Shader",
    options: [
      { name: "Off", value: defaultShader },
      { name: "SABR Filter", value: "sabr" },
      { name: "CRT Goat", value: "goat" },
    ],
  },
} satisfies SystemSettings;

export const activateRewindSetting = {
  rewind: {
    label: "Activate Rewind",
    options: [
      { name: "Off", value: defaultRewind },
      { name: "On", value: "true" },
    ],
    isSwitch: true,
  },
} satisfies SystemSettings;

const getShaderOptionParams = (
  system: "-pce" | "-ss",
  emulatorSettings?: AdvancedSettings,
) => {
  const shader = emulatorSettings?.shader || defaultShader;

  return [`${system}.shader`, shader];
};

const highResolutionGames = new Set(
  [
    "Dead or Alive",
    "DecAthlete",
    "Fighting Vipers",
    "Fighters Megamix",
    "Last Bronx",
    "Virtua Fighter 2",
    "Winter Heat",
  ].map(normalizeString),
);

const fixInterlacingSaturn = (gameName: string) => {
  const gameNameNormalized = normalizeString(gameName);
  if (highResolutionGames.has(gameNameNormalized)) {
    return ["-video.deinterlacer", "bob_offset"];
  }

  return [];
};

const setMultitapSaturn = (gameName: string) => {
  const gameNameNormalized = normalizeString(gameName);
  const multitapGamesSet = new Set(multitapGamesSaturn);
  const isMultitapGame = multitapGamesSet.has(gameNameNormalized);
  const isDoubleMultitapGame =
    isMultitapGame && gameNameNormalized.includes("bomberman");

  const multitapModePort1 = isDoubleMultitapGame ? "1" : "0";
  const multitapModePort2 = isMultitapGame ? "1" : "0";

  return [
    ...["-ss.input.sport1.multitap", multitapModePort1],
    ...["-ss.input.sport2.multitap", multitapModePort2],
  ];
};

const saturnBiosTypes = {
  us: "na_eu",
  japan: "jp",
};
export const mednafenSaturn: Application = {
  ...mednafen,
  createOptionParams: (props) => {
    const gamepads = getControllersSdl3();
    const virtualGamepadsSaturn = getVirtualGamepadsSaturn(gamepads);
    log("debug", "createOptionParams", virtualGamepadsSaturn);

    return [
      ...["-force_module", "ss"],
      ...props.biosFiles!.flatMap(({ type, filePath }) => [
        `-ss.bios_${type}`,
        filePath,
      ]),
      ...fixInterlacingSaturn(props.entryData.name),
      ...setMultitapSaturn(props.entryData.name),
      ...mednafen.createOptionParams!(props),
      ...virtualGamepadsSaturn,
      ...["-ss.stretch", "aspect"],
      ...getShaderOptionParams("-ss", props.emulatorSettings),
    ];
  },
  biosFiles: [
    {
      type: saturnBiosTypes.us,
      requiredFiles: [
        {
          filename: "mpr-17933.bin",
          hash: "96e106f740ab448cf89f0dd49dfbac7fe5391cb6bd6e14ad5e3061c13330266f",
        },
        {
          filename: "boot.rom",
          hash: "2bdb2d34aee13ba0a0d02362e59158aa325680a8b1e990dac6323f77a7bc8bac",
        },
      ],
    },
    {
      type: saturnBiosTypes.japan,
      requiredFiles: [
        {
          filename: "sega_101.bin",
          hash: "dcfef4b99605f872b6c3b6d05c045385cdea3d1b702906a0ed930df7bcb7deac",
        },
        {
          filename: "boot.rom",
          hash: "2bdb2d34aee13ba0a0d02362e59158aa325680a8b1e990dac6323f77a7bc8bac",
        },
      ],
    },
  ],
  bundledBiosOpenSource: true,
  settings: { ...activateRewindSetting, ...shaderSetting },
};

export const mednafenPcEngineCD: Application = {
  ...mednafen,
  createOptionParams: (props) => {
    const gamepads = getControllersSdl3();
    const virtualGamepadsPcEngine = getVirtualGamepadsPcEngine(gamepads);
    log("debug", "createOptionParams", virtualGamepadsPcEngine);
    return [
      ...["-force_module", "pce"],
      ...["-pce.cdbios", props.biosFiles!.at(0)!.filePath],
      ...["-pce.cddavolume", "100"], // music
      ...["-pce.cdpsgvolume", "50"], // shooting
      ...["-pce.adpcmvolume", "50"], // explosions
      ...["-pce.stretch", "aspect"],
      ...mednafen.createOptionParams!(props),
      ...virtualGamepadsPcEngine,
      ...getShaderOptionParams("-pce", props.emulatorSettings),
    ];
  },
  biosFiles: [
    {
      type: "default",
      requiredFiles: [
        /** Japan */
        {
          filename: "syscard3.pce",
          hash: "e11527b3b96ce112a037138988ca72fd117a6b0779c2480d9e03eaebece3d9ce",
        },
        /** US */
        {
          filename: "syscard3.pce",
          hash: "cadac2725711b3c442bcf237b02f5a5210c96f17625c35fa58f009e0ed39e4db",
        },
        {
          filename: "syscard2.pce",
          hash: "7abb2f2241d78b105aa63efb43c3c2bae1a94ebfd25376fdd17172c947b6267f",
        },
        /** Japan */
        {
          filename: "syscard1.pce",
          hash: "afe9f27f91ac918348555b86298b4f984643eafa2773196f2c5441ea84f0c3bb",
        },
        /** US */
        {
          filename: "syscard1.pce",
          hash: "bdd98396a3a81e61456599df0c5156aa2164fb64b5c303830f0254b3697b6290",
        },
      ],
    },
  ],
  settings: { ...activateRewindSetting, ...shaderSetting },
};
