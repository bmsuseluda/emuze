import type { Application } from "../../types.js";
import type { ApplicationId } from "../../applicationId.js";
import nodepath from "node:path";
import { log } from "../../../debug.server.js";
import { EOL } from "node:os";
import { keyboardConfig } from "./keyboardConfig.js";
import type { SectionReplacement } from "../../configFile.js";
import {
  chainSectionReplacements,
  replaceSection,
  splitConfigBySection,
  writeConfig,
} from "../../configFile.js";
import fs from "node:fs";
import { defaultSettings } from "./defaultSettings.js";
import { envPaths } from "../../../envPaths.server.js";
import { handleOperatingSystem } from "../../../operationsystem.server.js";
import { disableSetting, getSetting } from "./getSettings.js";
import { getGamepad, getVirtualGamepad } from "./getVirtualGamepad.js";
import { emulatorsConfigDirectory } from "../../../homeDirectory.server.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import {
  ApplicationHotkeys,
  Hotkey,
  hotkeysDefinition,
} from "../../../../types/hotkeys.js";
import { AdvancedSettings } from "../../../../types/jsonFiles/settings/advanced.js";

const applicationId: ApplicationId = "azahar";

const bundledPath = handleOperatingSystem({
  windows: nodepath.join(applicationId, "azahar.exe"),
  mac: nodepath.join(applicationId, "Azahar.app"),
  linux: nodepath.join(applicationId, `${applicationId}.AppImage`),
});

const configFileName = "qt-config.ini";
const configPathRelative = handleOperatingSystem({
  mac: nodepath.join("config", configFileName),
  linux: nodepath.join(configFileName),
});

const getConfigFilePath = () =>
  nodepath.join(emulatorsConfigDirectory, applicationId, configPathRelative);

export const replaceGamepadConfig: SectionReplacement = (sections) => {
  const gamepad = getGamepad();
  const virtualGamepad = gamepad ? getVirtualGamepad(gamepad) : keyboardConfig;

  return replaceSection(sections, "[Controls]", virtualGamepad);
};

export const replaceMiscellaneousConfig: SectionReplacement = (sections) =>
  replaceSection(sections, "[Miscellaneous]", [
    ...getSetting("check_for_update_on_start", false),
  ]);

const hotkeys: ApplicationHotkeys = {
  "Fast Forward": "Toggle%20Per-Application%20Speed",
  "Load State": "Quick%20Load",
  "Save State": "Quick%20Save",
  Fullscreen: "Fullscreen",
  "Swap Screen": "Swap%20Screens",
};

const getHotkeyParams = () =>
  Object.entries(hotkeys).flatMap(([key, value]) => [
    ...getSetting(
      `Shortcuts\\Main%20Window\\${value}\\KeySeq`,
      hotkeysDefinition[key as Hotkey].keyboard,
      false,
    ),
  ]);

// TODO: implement `disable param with same value` with setting the default value
export const replaceUiConfig =
  (n3dsRomsPath: string): SectionReplacement =>
  (sections) =>
    replaceSection(sections, "[UI]", [
      ...getHotkeyParams(),

      ...disableSetting("Shortcuts\\Main%20Window\\Load%20Amiibo\\KeySeq"),
      ...disableSetting("Shortcuts\\Main%20Window\\Remove%20Amiibo\\KeySeq"),
      ...disableSetting(
        "Shortcuts\\Main%20Window\\Continue\\Pause%20Emulation\\KeySeq",
      ),
      ...disableSetting(
        "Shortcuts\\Main%20Window\\Restart%20Emulation\\KeySeq",
      ),
      ...disableSetting("Shortcuts\\Main%20Window\\Stop%20Emulation\\KeySeq"),

      ...getSetting("confirmClose", false),
      ...getSetting("firstStart", false),
      ...getSetting("saveStateWarning", false),
      { keyValue: `Paths\\romsPath=${n3dsRomsPath}` },
      { keyValue: "fullscreen\\default=true" },
    ]);

const readConfigFile = (filePath: string) => {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    log(
      "debug",
      "azahar",
      "config file can not be read. defaultSettings will be used.",
      error,
    );
    return defaultSettings;
  }
};

export const replaceRendererConfig =
  (emulatorSettings?: AdvancedSettings): SectionReplacement =>
  (sections) => {
    const resolution = emulatorSettings?.resolution || defaultResolution;

    return replaceSection(sections, "[Renderer]", [
      ...getSetting("resolution_factor", resolution),
    ]);
  };

export const replaceLayoutConfig =
  (emulatorSettings?: AdvancedSettings): SectionReplacement =>
  (sections) => {
    const screenLayout = emulatorSettings?.screenLayout || defaultResolution;

    return replaceSection(sections, "[Layout]", [
      ...getSetting("layout_option", screenLayout),
      ...getSetting("swap_screen", false),
      ...getSetting("small_screen_position", "7"),
    ]);
  };

export const replaceConfigSections = (
  n3dsRomsPath: string,
  emulatorSettings?: AdvancedSettings,
) => {
  const filePath = getConfigFilePath();
  const fileContent = readConfigFile(filePath);

  const sections = splitConfigBySection(fileContent);

  const fileContentNew = chainSectionReplacements(
    sections,
    replaceUiConfig(n3dsRomsPath),
    replaceGamepadConfig,
    replaceLayoutConfig(emulatorSettings),
    replaceMiscellaneousConfig,
    replaceRendererConfig(emulatorSettings),
  ).join(EOL);

  writeConfig(filePath, fileContentNew);
};

const getConfigFileBasePath = handleOperatingSystem({
  windows: () => {
    const { config } = envPaths("Azahar", { suffix: "" });
    return nodepath.join(config);
  },
  mac: () => {
    const { data } = envPaths("Azahar", { suffix: "" });
    return nodepath.join(data);
  },
  linux: () => {
    const { config } = envPaths("azahar", { suffix: "emu" });
    return nodepath.join(config);
  },
});

const defaultResolution = "1";
const defaultScreenLayout = "0";

export const azahar: Application = {
  id: applicationId,
  name: "Azahar",
  fileExtensions: [".cci", ".zcia", ".zcci", ".z3dsx", ".zcxi", ".3ds"],
  defineEnvironmentVariables: () => ({ ...sdlGameControllerConfig }),
  configFile: {
    basePath: getConfigFileBasePath(),
    files: [configPathRelative],
  },
  createOptionParams: ({
    settings: {
      appearance: { fullscreen },
      general: { categoriesPath },
    },
    categoryData,
    emulatorSettings,
  }) => {
    const n3dsRomsPath = nodepath.join(categoriesPath, categoryData.name);
    replaceConfigSections(n3dsRomsPath, emulatorSettings);

    const optionParams = [];
    if (fullscreen) {
      // TODO: replace when issue is resolved https://github.com/azahar-emu/azahar/issues/2548
      // optionParams.push("--fullscreen");
      optionParams.push("-f");
    }
    return optionParams;
  },
  bundledPath,
  settings: {
    resolution: {
      label: "Internal Resolution",
      options: [
        { name: "Native", value: defaultResolution },
        { name: "HD", value: "3" },
        { name: "FHD", value: "5" },
        { name: "QHD", value: "6" },
        { name: "QHD+", value: "7" },
        { name: "4K UHD", value: "9" },
      ],
    },
    screenLayout: {
      label: "Screen Layout",
      options: [
        { name: "Default", value: defaultScreenLayout },
        { name: "Single Screen", value: "1" },
        { name: "Top Screen large", value: "2" },
        { name: "Side by Side", value: "3" },
        { name: "Hybrid", value: "5" },
      ],
    },
  },
  hotkeys,
};
