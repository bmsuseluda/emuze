import fs, { rmSync } from "node:fs";
import type {
  Application,
  DetectedRequiredFile,
  FindEntryNameFunction,
  OptionParamFunction,
  RequiredFiles,
} from "../../types.js";
import { findGameNameById } from "../../nameMappings/findGameNameById.js";
import mameGames from "./nameMapping/mame.json" with { type: "json" };
import nodepath from "node:path";
import type { ApplicationId } from "../../applicationId.js";
import { handleOperatingSystem } from "../../../operationsystem.server.js";
import { emulatorsConfigDirectory } from "../../../homeDirectory.server.js";
import { XMLParser } from "fast-xml-parser";
import XMLBuilder from "fast-xml-builder";
import { log } from "../../../debug.server.js";
import {
  createPorts,
  defaultConfig,
  PortConfig,
  PortType,
  type ConfigFile,
} from "./config.js";
import { splitByNewLine, writeConfig } from "../../configFile.js";
import { mameDefaultConfig } from "./mameDefaultConfig.js";
import { sdlGameControllerConfig } from "../../environmentVariables.js";
import {
  ApplicationHotkeys,
  Hotkey,
  hotkeysDefinition,
} from "../../../../types/hotkeys.js";
import { EOL } from "node:os";
import { AdvancedSettings } from "../../../../types/jsonFiles/settings/advanced.js";

const applicationId: ApplicationId = "mame";

const bundledPath = handleOperatingSystem({
  windows: nodepath.join(applicationId, "mame.exe"),
  mac: nodepath.join(applicationId, "mame"),
  linux: nodepath.join(applicationId, `${applicationId}.AppImage`),
});

const defaultConfigFileName = "default.cfg";
const mameConfigFileName = "mame.ini";

const defaultConfigPathRelative = nodepath.join("cfg", defaultConfigFileName);

const getConfigFilePath = (configFilePathRelative: string) =>
  nodepath.join(
    emulatorsConfigDirectory,
    applicationId,
    configFilePathRelative,
  );

const getDefaultConfigFilePath = () =>
  getConfigFilePath(defaultConfigPathRelative);
const getMameConfigFilePath = () => getConfigFilePath(mameConfigFileName);

const findMameArcadeGameName: FindEntryNameFunction = ({ entry: { name } }) =>
  findGameNameById(name, mameGames, "mame");

const readXmlConfigFile = (filePath: string) => {
  try {
    const file = fs.readFileSync(filePath, "utf8");
    const parser = new XMLParser({
      ignoreAttributes: false,
    });
    return parser.parse(file);
  } catch (error) {
    log("debug", "mame", "config file can not be read.", filePath, error);
    return defaultConfig;
  }
};

const readDefaultConfigFile = () =>
  readXmlConfigFile(getDefaultConfigFilePath()) as ConfigFile;

const hotkeys: ApplicationHotkeys = {
  "Fast Forward": "UI_FAST_FORWARD",
  "Load State": "UI_LOAD_STATE_QUICK",
  "Save State": "UI_SAVE_STATE_QUICK",
  "Emulator Menu": "UI_MENU",
  Fullscreen: "TOGGLE_FULLSCREEN",
};

const getHotkeyParams = () =>
  Object.entries(hotkeys).map<PortConfig>(([key, value]) => [
    value as PortType,
    `KEYCODE_${hotkeysDefinition[key as Hotkey].keyboard}`,
  ]);

const replaceDefaultConfigFile = () => {
  const fileContent = readDefaultConfigFile();

  const fileContentNew: ConfigFile = {
    ...fileContent,
    mameconfig: {
      ...fileContent?.mameconfig,
      system: {
        ...fileContent?.mameconfig?.system,
        input: {
          ...fileContent?.mameconfig?.system?.input,
          port: createPorts([
            ...getHotkeyParams(),
            ["SERVICE", "JOYCODE_1_BUTTON2 JOYCODE_1_SELECT OR KEYCODE_TAB"],
            ["UI_HELP", "NONE"],
            ["POWER_ON", "NONE"],
            ["POWER_OFF", "NONE"],
            ["MEMORY_RESET", "NONE"],
            ["UI_SAVE_STATE", "NONE"],
            ["UI_LOAD_STATE", "NONE"],
            ["UI_RESET_MACHINE", "NONE"],
            ["UI_SOFT_RESET", "NONE"],
            ["UI_TAPE_START", "NONE"],
            ["UI_TAPE_STOP", "NONE"],
            ["UI_AUDIT", "NONE"],
            ["UI_PAUSE", "NONE"],
            ["UI_PAUSE_SINGLE", "NONE"],
            ["UI_SHOW_GFX", "NONE"],
            ["UI_SHOW_FPS", "NONE"],
          ]),
        },
      },
    },
  };

  const builder = new XMLBuilder({ ignoreAttributes: false, format: true });
  const xmlContent = builder.build(fileContentNew);

  writeConfig(getDefaultConfigFilePath(), xmlContent);
};

const readMameConfigFile = (filePath: string) => {
  try {
    return fs.readFileSync(filePath, "utf8");
  } catch (error) {
    log(
      "debug",
      "mame",
      "config file can not be read. defaultSettings will be used.",
      error,
    );
    return mameDefaultConfig;
  }
};

interface MameConfig {
  video?: string;
  bgfx_backend?: string;
  bgfx_screen_chains?: string;
}

type Keys = keyof MameConfig;

const replaceMameConfigFile = (emulatorSettings?: AdvancedSettings) => {
  const mameConfigFilePath = getMameConfigFilePath();
  const fileContent = readMameConfigFile(mameConfigFilePath);
  const shader = emulatorSettings?.shader || defaultShader;

  const rows = splitByNewLine(fileContent);
  const settings = rows.reduce((accumulator, row) => {
    const rowTrimmed = row.trim();
    if (!rowTrimmed.startsWith("#") && rowTrimmed.length > 0) {
      const [key, value] = rowTrimmed.trim().split(/\s+/);
      accumulator[key as Keys] = value || "";
    }
    return accumulator;
  }, {} as MameConfig);

  settings["video"] = shader === "auto" ? "auto" : "bgfx";
  settings["bgfx_backend"] = "auto";
  settings["bgfx_screen_chains"] = shader === "auto" ? "" : shader;

  const fileContentNew = Object.entries(settings)
    .map(([key, value]) => `${key} ${value}`)
    .join(EOL);

  writeConfig(mameConfigFilePath, fileContentNew);
};

const removeSystemConfigFile = (systemName: string) => {
  const configFilePath = getConfigFilePath(
    nodepath.join("cfg", `${systemName}.cfg`),
  );
  rmSync(configFilePath, { force: true });
};

const createBiosRompath = (biosFiles?: DetectedRequiredFile[]) =>
  biosFiles ? `${nodepath.dirname(biosFiles.at(0)!.filePath)};` : "";

const getSharedMameOptionParams: OptionParamFunction = ({
  categoryData: { name },
  settings: {
    general: { categoriesPath },
    appearance: { fullscreen },
  },
  biosFiles,
  emulatorSettings,
  absoluteEntryPath,
}) => {
  const systemName = nodepath
    .basename(absoluteEntryPath)
    .split(nodepath.extname(absoluteEntryPath))[0];
  removeSystemConfigFile(systemName);
  replaceMameConfigFile(emulatorSettings);
  replaceDefaultConfigFile();

  const entryDirname = nodepath.join(categoriesPath, name);
  const optionParams = [];

  const configDirectory = nodepath.join(
    emulatorsConfigDirectory,
    applicationId,
  );

  const extraRomPath = createBiosRompath(biosFiles);

  optionParams.push(
    ...["-rompath", `${extraRomPath}${entryDirname}`],
    ...["-inipath", configDirectory],
    ...["-cfg_directory", nodepath.join(configDirectory, "cfg")],
    ...["-nvram_directory", nodepath.join(configDirectory, "nvram")],
    "-skip_gameinfo",
    fullscreen ? "-nowindow" : "-window",
  );

  return optionParams;
};

const defaultShader = "auto";

const neoGeoBiosFiles: RequiredFiles[] = [
  {
    type: "default",
    requiredFiles: [
      {
        filename: "uni-bios.rom",
        hash: "e016ce75097df0b5f5910e8eb4914439f5c77511de65df5a1e089eef147b256b",
      },
      {
        filename: "neogeo.zip",
        hash: "095f3324012226d67a968b4cb5bf291d96622228f74915deddd61a66985e3969",
      },
      {
        filename: "neogeo-bios-mvs-eu-v0.0.2.bin",
        hash: "94bce7938643627e56bbb7194469ca648dc9200be1bcc92f590cf7fa3f8da2f4",
      },
      {
        filename: "neogeo-bios-mvs-jp-v0.0.2.bin",
        hash: "bd374581d9c7360462b83dc139db9b48fe5f4859776509cf0041452472948431",
      },
      {
        filename: "neogeo-bios-mvs-us-v0.0.2.bin",
        hash: "818e1a9371e2fc6d270ddfa4755d8be32f9c582740ae0c91cfb18e1f3298c81d",
      },
    ],
  },
];

export const mame: Application = {
  id: applicationId,
  name: "MAME",
  fileExtensions: [".zip", ".chd", ".cue"],
  defineEnvironmentVariables: () => ({
    SDL_ENABLE_SCREEN_KEYBOARD: "0",
    ...sdlGameControllerConfig,
  }),
  createOptionParams: getSharedMameOptionParams,
  findEntryName: findMameArcadeGameName,
  bundledPath,
  hotkeys,
  settings: {
    shader: {
      label: "Shader",
      options: [
        { name: "Off", value: defaultShader },
        { name: "CRT Geom", value: "crt-geom" },
        { name: "CRT Geom Deluxe", value: "crt-geom-deluxe" },
        { name: "CRT Fighters", value: "Fighters" },
        { name: "LCD Grid", value: "lcd-grid" },
      ],
    },
  },
  excludeFiles: () =>
    neoGeoBiosFiles.flatMap(({ requiredFiles }) =>
      requiredFiles.map(({ filename }) => filename),
    ),
  biosFiles: neoGeoBiosFiles,
  bundledBiosOpenSource: true,
};

export const mameNeoGeo: Application = {
  ...mame,
  fileExtensions: [".zip", ".chd"],
  excludeFiles: () =>
    neoGeoBiosFiles.flatMap(({ requiredFiles }) =>
      requiredFiles.map(({ filename }) => filename),
    ),
  biosFiles: neoGeoBiosFiles,
  bundledBiosOpenSource: true,
};

export const mameNeoGeoCD: Application = {
  ...mame,
  fileExtensions: [".chd", ".cue"],
  createOptionParams: (props) => {
    removeSystemConfigFile("neocdz");
    return [...getSharedMameOptionParams(props), "neocdz", "-cdrm"];
  },
  excludeFiles: () =>
    mameNeoGeoCD.biosFiles!.flatMap(({ requiredFiles }) =>
      requiredFiles.map(({ filename }) => filename),
    ),
  findEntryName: undefined,
  biosFiles: [
    {
      type: "default",
      requiredFiles: [
        {
          filename: "uni-bioscd.rom",
          hash: "1c3ec20824a58e5f5cbf47ccc2c91a10f34d21cfa2791b3413cea89b0c920db8",
        },
        {
          filename: "neocdz.zip",
          hash: "61c9a0034ad19fc7199ff87785e2818712ea01bf1633bf9315166ffac9669a44",
        },
        {
          filename: "neocd.bin",
          hash: "5c1a7f47c1091dffc18a32a991665fda6aeba32fafe9d3e914568b89ce69c0a3",
        },
      ],
    },
  ],
  hotkeys: {
    ...mame.hotkeys,
    "Save State": undefined,
    "Load State": undefined,
  },
  bundledBiosOpenSource: true,
};
