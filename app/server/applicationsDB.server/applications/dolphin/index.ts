import type { Application } from "../../types.js";
import type { ParamToReplace, SectionReplacement } from "../../configFile.js";
import {
  chainSectionReplacements,
  replaceSection,
  splitConfigBySection,
  writeConfig,
} from "../../configFile.js";
import { EOL } from "node:os";
import fs from "node:fs";
import { log } from "../../../debug.server.js";
import nodepath from "node:path";
import { resetUnusedVirtualGamepads } from "../../resetUnusedVirtualGamepads.js";
import { defaultHotkeys } from "./defaultHotkeys.js";
import type { ApplicationId } from "../../applicationId.js";
import { emulatorsConfigDirectory } from "../../../homeDirectory.server.js";
import { handleOperatingSystem } from "../../../operationsystem.server.js";
import { getVirtualGamepads } from "./getVirtualGamepads.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import { getControllers } from "../../../gamepad.server.js";
import { defaultDolphinSettings } from "./defaultDolphinSettings.js";
import { defaultGfx } from "./defaultGfx.js";
import {
  ApplicationHotkeys,
  Hotkey,
  hotkeysDefinition,
} from "../../../../types/hotkeys.js";
import { AdvancedSettings } from "../../../../types/jsonFiles/settings/advanced.js";

const applicationId: ApplicationId = "dolphin";

const bundledPath = handleOperatingSystem({
  windows: nodepath.join(applicationId, "Dolphin.exe"),
  mac: nodepath.join(applicationId, "Dolphin.app"),
  linux: nodepath.join(applicationId, `${applicationId}.AppImage`),
});

const configFolderPath = nodepath.join(emulatorsConfigDirectory, applicationId);
const dolphinConfigFileName = nodepath.join(
  configFolderPath,
  "Config",
  "Dolphin.ini",
);
const gamepadConfigFileName = nodepath.join(
  configFolderPath,
  "Config",
  "GCPadNew.ini",
);
const hotkeysConfigFileName = nodepath.join(
  configFolderPath,
  "Config",
  "Hotkeys.ini",
);
const gfxConfigFileName = nodepath.join(configFolderPath, "Config", "GFX.ini");

export const replaceGamepadConfigSections: SectionReplacement = (sections) => [
  ...sections,
  getVirtualGamepads().join(EOL),
];

// TODO: extract to configFile.ts
const readConfigFile = (filePath: string, fallback: string) => {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    log(
      "debug",
      "dolphin",
      "config file can not be read. defaultSettings will be used.",
      error,
    );
    return fallback;
  }
};

export const replaceGamepadConfigFile = () => {
  const fileContentNew = getVirtualGamepads().join(EOL);
  writeConfig(gamepadConfigFileName, fileContentNew);
};

const hotkeys: ApplicationHotkeys = {
  "Fast Forward": "Emulation Speed/Disable Emulation Speed Limit",
  "Load State": "Load State/Load State Slot 1",
  "Save State": "Save State/Save State Slot 1",
  Fullscreen: "General/Toggle Fullscreen",
};

const getHotkeyParams = () =>
  Object.entries(hotkeys).flatMap<ParamToReplace>(([key, value]) => [
    {
      keyValue: `${value} = ${hotkeysDefinition[key as Hotkey].keyboard}`,
      disableParamWithSameValue: true,
    },
  ]);

export const replaceHotkeysSection: SectionReplacement = (sections) =>
  replaceSection(sections, "[Hotkeys]", [
    ...getHotkeyParams(),
    {
      keyValue: "Load State/Load State Slot 4 =",
    },
  ]);

export const replaceHotkeysFile = () =>
  replaceConfigSections(
    hotkeysConfigFileName,
    defaultHotkeys,
    replaceHotkeysSection,
  );

export const replaceGfxSettingsSection =
  (emulatorSettings?: AdvancedSettings): SectionReplacement =>
  (sections) => {
    const resolution = emulatorSettings?.resolution || defaultResolution;

    return replaceSection(sections, "[Settings]", [
      {
        keyValue: `InternalResolution = ${resolution}`,
      },
    ]);
  };

export const replaceGfxEnhancementsSection =
  (emulatorSettings?: AdvancedSettings): SectionReplacement =>
  (sections) => {
    const shader = emulatorSettings?.shader || defaultShader;

    return replaceSection(sections, "[Enhancements]", [
      {
        keyValue: `PostProcessingShader = ${shader}`,
      },
    ]);
  };

export const replaceGfxFile = (emulatorSettings?: AdvancedSettings) =>
  replaceConfigSections(
    gfxConfigFileName,
    defaultGfx,
    replaceGfxEnhancementsSection(emulatorSettings),
    replaceGfxSettingsSection(emulatorSettings),
  );

const setDeviceToStandardController = (index: number): ParamToReplace => ({
  keyValue: `SIDevice${index} = 6`,
});

export const replaceDolphinCoreSection: SectionReplacement = (sections) => {
  const gamepads = getControllers();
  const virtualGamepads = gamepads.length > 0 ? gamepads : ["keyboard"];
  const siDevices: ParamToReplace[] = [
    ...virtualGamepads.map((_, index) => setDeviceToStandardController(index)),
    ...resetUnusedVirtualGamepads(
      4,
      virtualGamepads.length,
      (index: number): ParamToReplace => ({
        keyValue: `SIDevice${index} = 0`,
      }),
    ),
  ];

  return replaceSection(sections, "[Core]", siDevices);
};

export const replaceDolphinFile = () =>
  replaceConfigSections(
    dolphinConfigFileName,
    defaultDolphinSettings,
    replaceDolphinCoreSection,
  );

// TODO: extract to configFile.ts
export const replaceConfigSections = (
  filePath: string,
  fallback: string,
  ...replaceSectionFunctions: SectionReplacement[]
) => {
  const fileContent = readConfigFile(filePath, fallback);

  const sections = splitConfigBySection(fileContent);

  const fileContentNew = chainSectionReplacements(
    sections,
    ...replaceSectionFunctions,
  ).join(EOL);

  writeConfig(filePath, fileContentNew);
};

const defaultResolution = "1";
const defaultShader = "";

export const dolphin: Application = {
  id: applicationId,
  name: "Dolphin",
  fileExtensions: [".iso", ".rvz"],
  defineEnvironmentVariables: () => ({ ...sdlGameControllerConfig }),
  createOptionParams: ({
    settings: {
      appearance: { fullscreen },
      general: { categoriesPath },
    },
    emulatorSettings,
  }) => {
    replaceDolphinFile();
    replaceGamepadConfigFile();
    replaceHotkeysFile();
    replaceGfxFile(emulatorSettings);

    const optionParams = [
      `--user=${configFolderPath}`,
      ...["--config", "Dolphin.Interface.ConfirmStop=False"],
      ...["--config", "Dolphin.Analytics.PermissionAsked=True"],
      ...["--config", "Dolphin.AutoUpdate.UpdateTrack="],
      ...["--config", `Dolphin.General.ISOPath0=${categoriesPath}`],
      ...["--config", "Dolphin.General.ISOPaths=1"],
      ...["--config", "Dolphin.General.RecursiveISOPaths=True"],
    ];

    log("debug", "optionParams", optionParams);

    if (fullscreen) {
      optionParams.push(...["--config", "Dolphin.Display.Fullscreen=True"]);
      optionParams.push("--batch");
    }

    return optionParams;
  },
  bundledPath,
  settings: {
    resolution: {
      label: "Internal Resolution",
      options: [
        { name: "Native", value: defaultResolution },
        { name: "HD", value: "2" },
        { name: "FHD", value: "3" },
        { name: "QHD", value: "4" },
        { name: "QHD+", value: "5" },
        { name: "4K UHD", value: "6" },
      ],
    },
    shader: {
      label: "Shader",
      options: [
        { name: "Off", value: defaultShader },
        { name: "CRT Lottes Fast", value: "crt_lottes_fast" },
        { name: "CRT PI", value: "crt_pi" },
      ],
    },
  },
  hotkeys,
};
