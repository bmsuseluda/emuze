import nodepath from "node:path";
import fs from "node:fs";
import type { ApplicationId } from "../../applicationId.js";
import type { Application } from "../../types.js";
import { envPaths } from "../../../envPaths.server.js";
import { handleOperatingSystem } from "../../../operationsystem.server.js";
import { EOL } from "node:os";
import { log } from "../../../debug.server.js";
import type { SectionReplacement } from "../../configFile.js";
import {
  chainSectionReplacements,
  replaceSection,
  splitConfigBySection,
  writeConfig,
} from "../../configFile.js";
import { defaultSettings } from "./defaultSettings.js";
import { hotkeys, replaceKeyboardConfig } from "./keyboardConfig.js";
import { getVirtualGamepad } from "./getVirtualGamepad.js";
import { emulatorsConfigDirectory } from "../../../homeDirectory.server.js";
import { bundledEmulatorsPathBase } from "../../../bundledEmulatorsPath.server.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import { EmuzeController, getControllers } from "../../../gamepad.server.js";
import { gamepadPs4Joystick } from "../../../../types/gamepad.js";
import { AdvancedSettings } from "../../../../types/jsonFiles/settings/advanced.js";
import { ScreenLayout } from "../../../settings.server.js";

const applicationId: ApplicationId = "melonds";

const bundledPath = handleOperatingSystem({
  windows: nodepath.join(applicationId, "melonDS.exe"),
  mac: nodepath.join(applicationId, "melonDS.app"),
  linux: nodepath.join(applicationId, `melonDS-x86_64.AppImage`),
});

const configFileName = "melonDS.toml";

const getConfigFilePath = () =>
  nodepath.join(emulatorsConfigDirectory, applicationId, configFileName);

const readConfigFile = (filePath: string) => {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    log(
      "debug",
      "melonDS",
      "config file can not be read. defaultSettings will be used.",
      error,
    );
    return defaultSettings;
  }
};

const replaceJoystickConfig =
  (emuzeController?: EmuzeController): SectionReplacement =>
  (sections) =>
    replaceSection(sections, "[Instance0.Joystick]", [
      ...getVirtualGamepad(emuzeController),
    ]);

const isGamepadWithTwoInstances = (emuzeController?: EmuzeController) =>
  emuzeController?.hasSteamHandle &&
  emuzeController.vendor === gamepadPs4Joystick.vendor &&
  (emuzeController.joystickName.includes("4") ||
    emuzeController.product === gamepadPs4Joystick.product);

const replaceInstanceConfig =
  (emuzeController?: EmuzeController): SectionReplacement =>
  (sections) => {
    const joystickId = isGamepadWithTwoInstances(emuzeController) ? 1 : 0;
    return replaceSection(sections, "[Instance0]", [
      { keyValue: `JoystickID = ${joystickId}` },
    ]);
  };

const replace3dGlConfig =
  (emulatorSettings?: AdvancedSettings): SectionReplacement =>
  (sections) => {
    const resolution = emulatorSettings?.resolution || defaultResolution;

    return replaceSection(sections, "[3D.GL]", [
      { keyValue: `ScaleFactor = ${resolution}` },
    ]);
  };

export const replace3dConfig: SectionReplacement = (sections) =>
  replaceSection(sections, "[3D]", [{ keyValue: "Renderer = 2" }]);

const replaceWindowConfig = (
  emulatorSettings?: AdvancedSettings,
): SectionReplacement => {
  const { screenLayout, screenSizing } =
    screenLayoutMapping[
      (emulatorSettings?.screenLayout || defaultScreenLayout) as ScreenLayoutId
    ];

  return (sections) =>
    replaceSection(sections, "[Instance0.Window0]", [
      { keyValue: `ScreenLayout = ${screenLayout}` },
      { keyValue: `ScreenSizing = ${screenSizing}` },
      { keyValue: `ScreenSwap = false` },
    ]);
};

const replaceConfigFile = (emulatorSettings?: AdvancedSettings) => {
  const filePath = getConfigFilePath();
  const fileContent = readConfigFile(filePath);

  const sections = splitConfigBySection(fileContent);

  const emuzeController = getControllers().at(0);

  const fileContentNew = chainSectionReplacements(
    sections,
    replace3dConfig,
    replace3dGlConfig(emulatorSettings),
    replaceInstanceConfig(emuzeController),
    replaceJoystickConfig(emuzeController),
    replaceKeyboardConfig,
    replaceWindowConfig(emulatorSettings),
  ).join(EOL);

  writeConfig(filePath, fileContentNew);
};

const getConfigFileBasePath = handleOperatingSystem({
  windows: () => {
    return nodepath.join(bundledEmulatorsPathBase, applicationId);
  },
  linux: () => {
    const { config } = envPaths("melonDS", { suffix: "" });
    return nodepath.join(config);
  },
});

const defaultResolution = "1";
const defaultScreenLayout: ScreenLayoutId = "default";

type ScreenLayoutId =
  "default" | "singleScreen" | "topScreenLarge" | "sideBySide" | "hybrid";

const screenLayoutMapping = {
  default: { screenLayout: 0, screenSizing: 0, label: "Default" },
  singleScreen: { screenLayout: 0, screenSizing: 4, label: "Single Screen" },
  topScreenLarge: {
    screenLayout: 0,
    screenSizing: 1,
    label: "Top Screen large",
  },
  sideBySide: { screenLayout: 2, screenSizing: 0, label: "Side by Side" },
  hybrid: { screenLayout: 3, screenSizing: 0, label: "Hybrid" },
} satisfies Record<
  ScreenLayoutId,
  { screenLayout: number; screenSizing: number; label: ScreenLayout }
>;

export const melonds: Application = {
  id: applicationId,
  name: "melonDS",
  fileExtensions: [".nds"],
  defineEnvironmentVariables: () => ({ ...sdlGameControllerConfig }),
  configFile: {
    basePath: getConfigFileBasePath(),
    files: [configFileName],
  },
  createOptionParams: ({
    settings: {
      appearance: { fullscreen },
    },
    emulatorSettings,
  }) => {
    replaceConfigFile(emulatorSettings);

    const optionParams = [];
    if (fullscreen) {
      optionParams.push("--fullscreen");
    }
    return optionParams;
  },
  bundledPath,
  settings: {
    resolution: {
      label: "Internal Resolution",
      options: [
        { name: "Native", value: defaultResolution },
        { name: "HD", value: "4" },
        { name: "FHD", value: "6" },
        { name: "QHD", value: "8" },
        { name: "QHD+", value: "9" },
        { name: "4K UHD", value: "12" },
      ],
    },
    screenLayout: {
      label: "Screen Layout",
      options: Object.entries(screenLayoutMapping).map(
        ([value, { label: name }]) => ({
          name,
          value,
        }),
      ),
    },
  },
  hotkeys,
  hotkeyOverwrites: {
    "Save State": ["LSHIFT", "F1"],
    "Load State": "F1",
  },
};
