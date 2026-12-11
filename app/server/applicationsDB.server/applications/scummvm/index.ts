import nodepath from "node:path";

import { handleOperatingSystem } from "../../../operationsystem.server.js";
import type { Application } from "../../types.js";
import type { ApplicationId } from "../../applicationId.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import { emulatorsConfigDirectory } from "../../../homeDirectory.server.js";
import { envPaths } from "../../../envPaths.server.js";
import { readFileSync } from "node:fs";
import { log } from "../../../debug.server.js";
import { defaultSettings } from "./defaultSettings.js";
import {
  chainSectionReplacements,
  ParamToReplace,
  replaceSection,
  SectionReplacement,
  splitConfigBySection,
  writeConfig,
} from "../../configFile.js";
import { EOL } from "node:os";
import {
  ApplicationHotkeys,
  Hotkey,
  hotkeysDefinition,
} from "../../../../types/hotkeys.js";

const applicationId: ApplicationId = "scummvm";

const bundledPath = handleOperatingSystem({
  windows: nodepath.join(applicationId, "scummvm.exe"),
  mac: nodepath.join(applicationId, "ScummVM.app"),
  linux: nodepath.join(applicationId, `${applicationId}.AppImage`),
});

const configFileName = "scummvm.ini";

const getConfigFilePath = () =>
  nodepath.join(emulatorsConfigDirectory, applicationId, configFileName);

const readConfigFile = (filePath: string) => {
  try {
    return readFileSync(filePath, "utf8");
  } catch (error) {
    log(
      "debug",
      "duckstation",
      "config file can not be read. defaultSettings will be used.",
      error,
    );
    return defaultSettings;
  }
};

const replaceScummvmSection: SectionReplacement = (sections) =>
  replaceSection(sections, "[scummvm]", [
    { keyValue: "confirm_exit=false" },
    { keyValue: "gui_scale=150" },
    { keyValue: "window_maximized=true" },
  ]);

const hotkeys: ApplicationHotkeys = {
  "Emulator Menu": "keymap_global_MENU",
  Fullscreen: "keymap_sdl-graphics_FULS",
};

const getHotkeyParams = () =>
  Object.entries(hotkeys).flatMap<ParamToReplace>(([key, value]) => [
    {
      keyValue: `${value}=${hotkeysDefinition[key as Hotkey].keyboard}`,
      disableParamWithSameValue: true,
    },
  ]);

const replaceKeymapperSection: SectionReplacement = (sections) =>
  replaceSection(sections, "[keymapper]", getHotkeyParams());

export const replaceConfigSections = () => {
  const filePath = getConfigFilePath();
  const fileContent = readConfigFile(filePath);

  const sections = splitConfigBySection(fileContent);

  const fileContentNew = chainSectionReplacements(
    sections,
    replaceScummvmSection,
    replaceKeymapperSection,
  ).join(EOL);

  writeConfig(filePath, fileContentNew);
};

const getConfigFileBasePath = handleOperatingSystem({
  linux: () => {
    const { config } = envPaths("scummvm", { suffix: "" });
    return nodepath.join(config);
  },
});

export const scummvm: Application = {
  id: applicationId,
  name: "ScummVM",
  entryAsDirectory: true,
  omitAbsoluteEntryPathAsLastParam: true,
  defineEnvironmentVariables: () => ({ ...sdlGameControllerConfig }),
  createOptionParams: ({
    settings: {
      appearance: { fullscreen },
    },
    absoluteEntryPath,
  }) => {
    replaceConfigSections();

    const optionParams = [`--gfx-mode=opengl`, `--stretch-mode=fit`];
    if (fullscreen) {
      optionParams.push("--fullscreen");
    }
    optionParams.push(`--path=${absoluteEntryPath}`);
    optionParams.push("--auto-detect");
    return optionParams;
  },
  configFile: {
    basePath: getConfigFileBasePath(),
    files: [configFileName],
  },
  bundledPath,
  hotkeys,
};
