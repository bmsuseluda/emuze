import fs from "node:fs";
import sdl from "@kmamal/sdl3";
import YAML from "yaml";
import type { Application } from "../../types.js";
import nodepath from "node:path";
import { log } from "../../../debug.server.js";
import type { ApplicationId } from "../../applicationId.js";
import { defaultGuiSettings } from "./defaultGuiSettings.js";
import { envPaths } from "../../../envPaths.server.js";
import type { ParamToReplace, SectionReplacement } from "../../configFile.js";
import {
  chainSectionReplacements,
  replaceSection,
  splitConfigBySection,
  writeConfig,
} from "../../configFile.js";
import { EOL } from "node:os";
import type {
  ActiveInputConfigFile,
  ConfigFile as GemConfigFile,
  ConfigMouseConfigFile,
  GemMouseConfigFile,
  GlobalDefaultInputConfigFile,
  VfsConfigFile,
  ConfigFile,
} from "./config.js";
import {
  handleOperatingSystem,
  isWindows,
  replaceToPosixPathing,
} from "../../../operationsystem.server.js";
import { bundledEmulatorsPathBase } from "../../../bundledEmulatorsPath.server.js";
import { emulatorsConfigDirectory } from "../../../homeDirectory.server.js";
import {
  excludePlaystationFiles,
  findPlaystation3GameName,
} from "./findEntryName.js";
import { getVirtualGamepads } from "./getVirtualGamepads.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import { isLightgunConnected } from "../../../../types/gamepad.js";
import { removeFile } from "../../../readWriteData.server.js";
import {
  ApplicationHotkeys,
  Hotkey,
  hotkeysDefinition,
} from "../../../../types/hotkeys.js";
import { AdvancedSettings } from "../../../../types/jsonFiles/settings/advanced.js";

const applicationId: ApplicationId = "rpcs3";

const bundledPath = handleOperatingSystem({
  windows: nodepath.join(applicationId, "rpcs3.exe"),
  mac: nodepath.join(applicationId, "RPCS3.app"),
  linux: nodepath.join(applicationId, `${applicationId}.AppImage`),
});

const guiConfigFileName = "CurrentSettings.ini";
const vfsConfigFileName = "vfs.yml";
const activeInputConfigFileName = "active_input_configurations.yml";
const globalDefaultInputConfigFileName = "Default.yml";
const rpcnConfigFileName = "rpcn.yml";
const gemConfigFileName = "gem.yml";
const gemMouseConfigFileName = "gem_mouse.yml";
const gemRealConfigFileName = "gem_real.yml";
const rawMouseConfigFileName = "raw_mouse.yml";
const configMouseConfigFileName = "config_mouse.yml";
const gamesFileName = "games.yml";
const configFileName = "config.yml";

const guiConfigPathRelative = nodepath.join("GuiConfigs", guiConfigFileName);
const vfsConfigPathRelative = isWindows()
  ? nodepath.join("config", vfsConfigFileName)
  : nodepath.join(vfsConfigFileName);
const rpcnConfigPathRelative = isWindows()
  ? nodepath.join("config", rpcnConfigFileName)
  : nodepath.join(rpcnConfigFileName);
const gemConfigPathRelative = isWindows()
  ? nodepath.join("config", gemConfigFileName)
  : nodepath.join(gemConfigFileName);
const gemMouseConfigPathRelative = isWindows()
  ? nodepath.join("config", gemMouseConfigFileName)
  : nodepath.join(gemMouseConfigFileName);
const gemRealConfigPathRelative = isWindows()
  ? nodepath.join("config", gemRealConfigFileName)
  : nodepath.join(gemRealConfigFileName);
const rawMouseConfigPathRelative = isWindows()
  ? nodepath.join("config", rawMouseConfigFileName)
  : nodepath.join(rawMouseConfigFileName);
const configMouseConfigPathRelative = isWindows()
  ? nodepath.join("config", configMouseConfigFileName)
  : nodepath.join(configMouseConfigFileName);
const activeInputConfigPathRelative = isWindows()
  ? nodepath.join("config", "input_configs", activeInputConfigFileName)
  : nodepath.join("input_configs", activeInputConfigFileName);
const globalDefaultInputConfigPathRelative = isWindows()
  ? nodepath.join(
      "config",
      "input_configs",
      "global",
      globalDefaultInputConfigFileName,
    )
  : nodepath.join("input_configs", "global", globalDefaultInputConfigFileName);
const gamesPathRelative = isWindows()
  ? nodepath.join("config", gamesFileName)
  : nodepath.join(gamesFileName);
const configPathRelative = isWindows()
  ? nodepath.join("config", configFileName)
  : nodepath.join(configFileName);

const readYmlConfigFile = (filePath: string) => {
  try {
    const file = fs.readFileSync(filePath, "utf8");
    return YAML.parse(file);
  } catch (error) {
    log("debug", "rpcs3", "config file can not be read.", filePath, error);
    return {};
  }
};

const readGuiConfigFile = (filePath: string) => {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    log(
      "debug",
      "rpcs3",
      "gui config file can not be read. defaultSettings will be used.",
      error,
    );
    return defaultGuiSettings;
  }
};
const getFilePathForConfig = (configFilePathRelative: string) =>
  nodepath.join(
    emulatorsConfigDirectory,
    applicationId,
    configFilePathRelative,
  );
export const getGuiConfigFilePath = () =>
  getFilePathForConfig(guiConfigPathRelative);
const getVfsConfigFilePath = () => getFilePathForConfig(vfsConfigPathRelative);
const getGemMouseConfigFilePath = () =>
  getFilePathForConfig(gemMouseConfigPathRelative);
const getConfigMouseConfigFilePath = () =>
  getFilePathForConfig(configMouseConfigPathRelative);
const getGemConfigFilePath = () => getFilePathForConfig(gemConfigPathRelative);
const getActiveInputConfigFilePath = () =>
  getFilePathForConfig(activeInputConfigPathRelative);
const getGlobalDefaultInputConfigFilePath = () =>
  getFilePathForConfig(globalDefaultInputConfigPathRelative);
const getGamesFilePath = () => getFilePathForConfig(gamesPathRelative);
const getConfigFilePath = () => getFilePathForConfig(configPathRelative);

const readVfsConfigFile = () =>
  readYmlConfigFile(getVfsConfigFilePath()) as VfsConfigFile;
const readGemMouseConfigFile = () =>
  readYmlConfigFile(getGemMouseConfigFilePath()) as GemMouseConfigFile;
const readConfigMouseConfigFile = () =>
  readYmlConfigFile(getConfigMouseConfigFilePath()) as ConfigMouseConfigFile;
const readGemConfigFile = () =>
  readYmlConfigFile(getGemConfigFilePath()) as GemConfigFile;

const replaceMetaConfig: SectionReplacement = (sections) =>
  replaceSection(sections, "[Meta]", [{ keyValue: "checkUpdateStart=false" }]);

const replacePadNavigationConfig: SectionReplacement = (sections) =>
  replaceSection(sections, "[PadNavigation]", [
    { keyValue: "allow_global_pad_input=true" },
    { keyValue: "pad_input_enabled=true" },
  ]);

const replaceMainWindowConfig: SectionReplacement = (sections) =>
  replaceSection(sections, "[main_window]", [
    { keyValue: "confirmationBoxExitGame=false" },
    { keyValue: "infoBoxEnabledWelcome=false" },
  ]);

const hotkeys: ApplicationHotkeys = {
  "Save State": "game_window_savestate",
  Fullscreen: "game_window_toggle_fullscreen",
  "Emulator Menu": "gw_home_menu",
  "Fast Forward": "game_window_frame_limit",
};

const getHotkeyParams = () =>
  Object.entries(hotkeys).flatMap<ParamToReplace>(([key, value]) => [
    {
      keyValue: `${value}=${hotkeysDefinition[key as Hotkey].keyboard}`,
      disableParamWithSameValue: true,
    },
  ]);

const replaceShortcutsConfig: SectionReplacement = (sections) =>
  replaceSection(sections, "[Shortcuts]", [
    ...getHotkeyParams(),
    {
      keyValue: "game_window_toggle_recording=",
    },
  ]);

const replaceFileSystemConfig =
  (ps3RomsPath: string): SectionReplacement =>
  (sections) =>
    replaceSection(sections, "[FileSystem]", [
      {
        keyValue: `emulator_dir_list=${ps3RomsPath}`,
      },
      { keyValue: "dev_bdvd_list=$(EmulatorDir)dev_bdvd/" },
      { keyValue: "dev_flash2_list=$(EmulatorDir)dev_flash2/" },
      { keyValue: "dev_flash3_list=$(EmulatorDir)dev_flash3/" },
      { keyValue: "dev_flash_list=$(EmulatorDir)dev_flash/" },
      { keyValue: "dev_hdd0_list=$(EmulatorDir)dev_hdd0/" },
      { keyValue: "dev_hdd1_list=$(EmulatorDir)dev_hdd1/" },
      { keyValue: "games_list=$(EmulatorDir)games/" },
    ]);

const removeGamesFile = () => {
  removeFile(getGamesFilePath());
};

export const replaceGuiConfigFile = (ps3RomsPath: string) => {
  const filePath = getGuiConfigFilePath();
  const fileContent = readGuiConfigFile(filePath);

  const sections = splitConfigBySection(fileContent);

  const fileContentNew = chainSectionReplacements(
    sections,
    replaceMetaConfig,
    replaceMainWindowConfig,
    replacePadNavigationConfig,
    replaceShortcutsConfig,
    replaceFileSystemConfig(ps3RomsPath),
  ).join(EOL);

  writeConfig(filePath, fileContentNew);
};

const replaceVfsConfigFile = (ps3RomsPath: string) => {
  const fileContent = readVfsConfigFile();
  const fileContentNew: VfsConfigFile = {
    ...fileContent,
    "$(EmulatorDir)": ps3RomsPath,
    "/dev_hdd0/": "$(EmulatorDir)dev_hdd0/",
    "/dev_hdd1/": "$(EmulatorDir)dev_hdd1/",
    "/dev_flash/": "$(EmulatorDir)dev_flash/",
    "/dev_flash2/": "$(EmulatorDir)dev_flash2/",
    "/dev_flash3/": "$(EmulatorDir)dev_flash3/",
    "/dev_bdvd/": "$(EmulatorDir)dev_bdvd/",
    "/games/": "$(EmulatorDir)games/",
  };

  writeConfig(getVfsConfigFilePath(), YAML.stringify(fileContentNew));
};

const replaceGemMouseConfigFile = () => {
  const fileContent = readGemMouseConfigFile();
  const fileContentNew: GemMouseConfigFile = {
    ...fileContent,
    "Player 1": {
      ...fileContent["Player 1"],
      T: "Mouse Button 1",
      Start: "Mouse Button 3",
      Select: "Mouse Button 7",
      Triangle: "",
      Circle: "",
      Cross: "",
      Square: "",
      Move: "Mouse Button 2",
      Combo: "Mouse Button 6",
      "Combo Triangle": "Mouse Button 7",
      "Combo Circle": "Mouse Button 2",
      "Combo Cross": "Mouse Button 1",
      "Combo Square": "Mouse Button 3",
      "Combo Move": "",
      "Combo T": "",
    },
  };

  writeConfig(getGemMouseConfigFilePath(), YAML.stringify(fileContentNew));
};

const replaceConfigMouseConfigFile = () => {
  const fileContent = readConfigMouseConfigFile();
  const fileContentNew: ConfigMouseConfigFile = {
    ...fileContent,
    "Button 1": "Mouse Left",
    "Button 2": "Mouse Right",
    "Button 3": "Mouse Middle",
    "Button 4": "",
    "Button 5": "",
    "Button 6": 1,
    "Button 7": 5,
    "Button 8": "",
  };

  writeConfig(getConfigMouseConfigFilePath(), YAML.stringify(fileContentNew));
};

const replaceGemConfigFile = () => {
  const fileContent = readGemConfigFile();
  const fileContentNew: GemConfigFile = {
    ...fileContent,
    "Input/Output": {
      ...fileContent["Input/Output"],
      Keyboard: "Basic",
      Mouse: "Basic",
      Camera: "Fake",
      "Camera type": "PS Eye",
      "Camera flip": "None",
      "Camera ID": "Default",
      Move: "Mouse",
    },
  };

  writeConfig(getGemConfigFilePath(), YAML.stringify(fileContentNew));
};

const readActiveInputConfigFile = () =>
  readYmlConfigFile(getActiveInputConfigFilePath()) as ActiveInputConfigFile;

const replaceActiveInputConfigFile = () => {
  const fileContent = readActiveInputConfigFile();
  const fileContentNew: ActiveInputConfigFile = {
    ...fileContent,
    "Active Configurations": {
      global: "Default",
    },
  };

  writeConfig(getActiveInputConfigFilePath(), YAML.stringify(fileContentNew));
};

const readGlobalDefaultInputConfigFile = () =>
  readYmlConfigFile(
    getGlobalDefaultInputConfigFilePath(),
  ) as GlobalDefaultInputConfigFile;

const replaceGlobalDefaultInputConfigFile = (isPs1Classic: boolean) => {
  const virtualGamepads = getVirtualGamepads(isPs1Classic);

  const fileContent = readGlobalDefaultInputConfigFile();
  const fileContentNew: GlobalDefaultInputConfigFile = {
    ...fileContent,
    ...virtualGamepads,
  };

  writeConfig(
    getGlobalDefaultInputConfigFilePath(),
    YAML.stringify(fileContentNew, { aliasDuplicateObjects: false }),
  );
};

const defaultResolution = "100";

const readConfigFile = () =>
  readYmlConfigFile(getConfigFilePath()) as ConfigFile;

const replaceConfigFile = (emulatorSettings?: AdvancedSettings) => {
  const resolution = emulatorSettings?.resolution || defaultResolution;

  const fileContent = readConfigFile();
  const fileContentNew: ConfigFile = {
    ...fileContent,
    "Resolution Scale": Number(resolution),
  };

  writeConfig(
    getConfigFilePath(),
    YAML.stringify(fileContentNew, { aliasDuplicateObjects: false }),
  );
};

const getConfigFileBasePath = () => {
  const windowsConfigFolder = nodepath.join(
    bundledEmulatorsPathBase,
    applicationId,
  );
  const { config } = envPaths("rpcs3", { suffix: "" });

  return isWindows()
    ? nodepath.join(windowsConfigFolder)
    : nodepath.join(config);
};

const searchGamesOnlyIn = [nodepath.join("dev_hdd0", "game"), "games"];

export const rpcs3: Application = {
  id: applicationId,
  name: "RPCS3",
  defineEnvironmentVariables: () => ({ ...sdlGameControllerConfig }),
  omitAbsoluteEntryPathAsLastParam: true,
  searchGamesOnlyIn: searchGamesOnlyIn,
  requiredSystemFolderStructure: [
    ...searchGamesOnlyIn,
    nodepath.join("dev_hdd0", "home"),
  ],
  fileExtensions: [
    nodepath.join("USRDIR", "EBOOT.BIN"),
    nodepath.join("USRDIR", "CONTENT", "EBOOT.PBP"),
  ],
  findEntryName: findPlaystation3GameName,
  configFile: {
    basePath: getConfigFileBasePath(),
    files: [
      guiConfigPathRelative,
      vfsConfigPathRelative,
      activeInputConfigPathRelative,
      globalDefaultInputConfigPathRelative,
      rpcnConfigPathRelative,
      gemConfigPathRelative,
      gemMouseConfigPathRelative,
      gemRealConfigPathRelative,
      rawMouseConfigPathRelative,
      configMouseConfigPathRelative,
      gamesPathRelative,
      configPathRelative,
      "patches",
      "savestates",
    ],
  },
  createOptionParams: ({
    settings: {
      appearance: { fullscreen },
      general: { categoriesPath },
    },
    categoryData,
    absoluteEntryPath,
    emulatorSettings,
  }) => {
    const ps3RomsPath = nodepath.posix
      .join(replaceToPosixPathing(categoriesPath), categoryData.name)
      .normalize();
    const ps3RomsPathWithTrailingSeparator = `${ps3RomsPath}${ps3RomsPath.endsWith(nodepath.posix.sep) ? "" : nodepath.posix.sep}`;
    const isPs1Classic = absoluteEntryPath.endsWith("EBOOT.PBP");
    log("debug", "rpcs3", "ps3RomsPath", ps3RomsPathWithTrailingSeparator);

    removeGamesFile();
    replaceGuiConfigFile(ps3RomsPathWithTrailingSeparator);
    replaceVfsConfigFile(ps3RomsPathWithTrailingSeparator);
    replaceGemMouseConfigFile();
    replaceConfigMouseConfigFile();
    replaceGemConfigFile();
    replaceActiveInputConfigFile();
    replaceGlobalDefaultInputConfigFile(isPs1Classic);
    replaceConfigFile(emulatorSettings);

    const optionParams = [];
    if (fullscreen && !isLightgunConnected(sdl.joystick.devices)) {
      optionParams.push("--fullscreen");
      optionParams.push("--no-gui");
    }

    const gameFolderPath = fs.realpathSync(
      absoluteEntryPath.split("USRDIR")[0],
    );
    optionParams.push(gameFolderPath);
    return optionParams;
  },
  excludeFiles: excludePlaystationFiles,
  bundledPath,
  hotkeys,
  settings: {
    resolution: {
      label: "Internal Resolution",
      options: [
        { name: "Native", value: defaultResolution },
        { name: "FHD", value: "150" },
        { name: "QHD", value: "200" },
        { name: "QHD+", value: "250" },
        { name: "4K UHD", value: "300" },
      ],
    },
  },
};
