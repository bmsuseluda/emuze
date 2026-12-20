import type { General } from "../types/jsonFiles/settings/general.js";
import type { Appearance } from "../types/jsonFiles/settings/appearance.js";
import { FileDataCache } from "./FileDataCache.server.js";
import type { Advanced } from "../types/jsonFiles/settings/advanced.js";

export interface SystemSettingOption {
  name: string;
  value: string;
}

export interface SystemSetting {
  label: string;
  options: SystemSettingOption[];
  isSwitch?: boolean;
}

type OptionsAsSwitch = [
  { name: "Off"; value: string },
  { name: "On"; value: string },
];

export interface SettingEmulator extends SystemSetting {
  label: "Emulator";
  options: { name: string; value: string }[];
}

type Resolution = "Native" | "HD" | "FHD" | "QHD" | "QHD+" | "4K UHD";
export interface SettingResolution extends SystemSetting {
  label: "Internal Resolution";
  options: {
    name: Resolution | `${Resolution} | ${Resolution}`;
    value: string;
  }[];
}

type Shader = "Off" | `CRT ${string}` | `LCD ${string}` | `${string} Filter`;
export interface SettingShader extends SystemSetting {
  label: "Shader";
  options: { name: Shader; value: string }[];
}

export interface SettingPerspectiveCorrection extends SystemSetting {
  label: "Perspective Correction";
  options: OptionsAsSwitch;
  isSwitch: true;
}

export interface SettingWidescreen extends SystemSetting {
  label: "Apply Widescreen Patches";
  options: OptionsAsSwitch;
  isSwitch: true;
}

export interface Setting60fps extends SystemSetting {
  label: "Apply 60 FPS Patches";
  options: OptionsAsSwitch;
  isSwitch: true;
}

export interface SettingNtscTimings extends SystemSetting {
  label: "Force NTSC Timings";
  options: OptionsAsSwitch;
  isSwitch: true;
}

export interface SettingRewind extends SystemSetting {
  label: "Activate Rewind";
  options: OptionsAsSwitch;
  isSwitch: true;
}

export type ScreenLayout =
  "Default" | "Single Screen" | "Top Screen large" | "Side by Side" | "Hybrid";
export interface SettingScreenLayout extends SystemSetting {
  label: "Screen Layout";
  options: { name: ScreenLayout; value: string }[];
}

export type SystemSettings = Partial<{
  emulator: SettingEmulator;
  resolution: SettingResolution;
  shader: SettingShader;
  screenLayout: SettingScreenLayout;
  rewind: SettingRewind;
  perspectiveCorrection: SettingPerspectiveCorrection;
  widescreen: SettingWidescreen;
  "60fps": Setting60fps;
  ntscTimings: SettingNtscTimings;
}>;

export type SettingsID = "general" | "appearance" | "advanced" | "about";

export interface Category {
  id: SettingsID;
  name: string;
  to: SettingsID;
}

export const categories = [
  {
    id: "advanced",
    name: "Advanced",
    to: "advanced",
  },
  {
    id: "general",
    name: "General",
    to: "general",
  },
  {
    id: "appearance",
    name: "Appearance",
    to: "appearance",
  },
  {
    id: "about",
    name: "About",
    to: "about",
  },
] satisfies Category[];

export const paths = {
  general: "data/settings/general.json",
  appearance: "data/settings/appearance.json",
  advanced: "data/settings/advanced.json",
  about: "data/settings/about.json",
} satisfies Record<SettingsID, string>;

const generalDataCache = new FileDataCache<General>(paths.general, {});
export const readGeneral = (): General | null => {
  const testRomsPath = process.env.EMUZE_TEST_ROMS_PATH;
  const testBiosPath = process.env.EMUZE_TEST_BIOS_PATH;
  const result = generalDataCache.readFile();

  if (result) {
    return {
      ...result,
      categoriesPath: testRomsPath || result.categoriesPath,
      biosPath: testBiosPath || result.biosPath,
    };
  }

  return generalDataCache.readFile();
};
export const writeGeneral = (general: General) =>
  generalDataCache.writeFile(general);
export const invalidateGeneralDataCache = () => {
  generalDataCache.invalidateCache();
};

const appearanceDataCache = new FileDataCache<Appearance>(paths.appearance, {});
export const readAppearance = (updateCache?: boolean) =>
  appearanceDataCache.readFile(updateCache) || {};
export const writeAppearance = (appearance: Appearance) =>
  appearanceDataCache.writeFile(appearance);
export const invalidateAppearanceDataCache = () => {
  appearanceDataCache.invalidateCache();
};

const advancedDataCache = new FileDataCache<Advanced>(paths.advanced, {});
export const readAdvanced = (updateCache?: boolean) =>
  advancedDataCache.readFile(updateCache) || {};
export const writeAdvanced = (advanced: Advanced) =>
  advancedDataCache.writeFile(advanced);
export const invalidateAdvancedDataCache = () => {
  advancedDataCache.invalidateCache();
};
