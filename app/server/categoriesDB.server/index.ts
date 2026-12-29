import { rpcs3 } from "../applicationsDB.server/applications/rpcs3/index.js";
import {
  mame,
  mameNeoGeo,
  mameNeoGeoCD,
} from "../applicationsDB.server/applications/mame/index.js";
import { dosboxpure } from "../applicationsDB.server/applications/dosbox/index.js";
import { scummvm } from "../applicationsDB.server/applications/scummvm/index.js";
import type { Category } from "./types.js";
import type { SystemId } from "./systemId.js";
import { pcsx2 } from "../applicationsDB.server/applications/pcsx2/index.js";
import { ryujinx } from "../applicationsDB.server/applications/ryujinx/index.js";
import { dolphin } from "../applicationsDB.server/applications/dolphin/index.js";
import {
  mednafenPcEngineCD,
  mednafenSaturn,
} from "../applicationsDB.server/applications/mednafen/index.js";
import { azahar } from "../applicationsDB.server/applications/azahar/index.js";
import { ppsspp } from "../applicationsDB.server/applications/ppsspp/index.js";
import { flycast } from "../applicationsDB.server/applications/flycast/index.js";
import { xemu } from "../applicationsDB.server/applications/xemu/index.js";
import { melonds } from "../applicationsDB.server/applications/melonds/index.js";
import { cemu } from "../applicationsDB.server/applications/cemu/index.js";
import {
  isRmgForN64,
  rosaliesMupenGui,
} from "../applicationsDB.server/applications/rmg/index.js";
import {
  eden,
  isEdenForSwitch,
} from "../applicationsDB.server/applications/eden/index.js";
import { aresNintendo64 } from "../applicationsDB.server/applications/ares/systems/n64.js";
import {
  aresGameBoyColor,
  gameBoyColorSystemName,
} from "../applicationsDB.server/applications/ares/systems/gameBoyColor.js";
import { aresGameGear } from "../applicationsDB.server/applications/ares/systems/gameGear.js";
import { aresSuperNintendo } from "../applicationsDB.server/applications/ares/systems/snes.js";
import { aresNES } from "../applicationsDB.server/applications/ares/systems/nes.js";
import { aresGameBoyAdvance } from "../applicationsDB.server/applications/ares/systems/gameBoyAdvance.js";
import { aresMasterSystem } from "../applicationsDB.server/applications/ares/systems/masterSystem.js";
import { aresMegaDrive } from "../applicationsDB.server/applications/ares/systems/megaDrive.js";
import { aresSegaCd } from "../applicationsDB.server/applications/ares/systems/segaCd.js";
import { aresSegaMegaLd } from "../applicationsDB.server/applications/ares/systems/segaMegaLd.js";
import { aresSega32x } from "../applicationsDB.server/applications/ares/systems/sega32x.js";
import { aresPcEngine } from "../applicationsDB.server/applications/ares/systems/pcEngine.js";
import { aresSuperGrafx } from "../applicationsDB.server/applications/ares/systems/superGrafx.js";
import {
  aresNeoGeoPocket,
  isNgpcForNgp,
  neoGeoPocketSystemName,
} from "../applicationsDB.server/applications/ares/systems/neoGeoPocket.js";
import {
  aresNeoGeoPocketColor,
  neoGeoPocketColorSystemName,
} from "../applicationsDB.server/applications/ares/systems/neoGeoPocketColor.js";
import { riverhorse } from "../applicationsDB.server/applications/riverhorse/index.js";
import {
  aresGameBoy,
  gameBoySystemName,
  isGbcForGb,
} from "../applicationsDB.server/applications/ares/systems/gameBoy.js";

export const sonyplaystation: Category = {
  id: "sonyplaystation",
  names: ["Sony PlayStation", "PlayStation", "psx", "ps1", "psone"],
  igdbPlatformIds: [7],
  getApplication: () => riverhorse,
  hasAnalogStick: true,
};

export const sonyplaystation2: Category = {
  id: "sonyplaystation2",
  names: ["Sony PlayStation 2", "PlayStation 2", "ps2"],
  igdbPlatformIds: [8],
  getApplication: () => pcsx2,
  hasAnalogStick: true,
};

export const sonyplaystation3: Category = {
  id: "sonyplaystation3",
  names: ["Sony PlayStation 3", "PlayStation 3", "ps3"],
  igdbPlatformIds: [9],
  getApplication: () => rpcs3,
  hasAnalogStick: true,
};

export const sonypsp: Category = {
  id: "sonypsp",
  names: [
    "Sony PlayStation Portable",
    "PlayStation Portable",
    "Sony PSP",
    "PSP",
  ],
  igdbPlatformIds: [38],
  getApplication: () => ppsspp,
  hasAnalogStick: true,
};

export const segamastersystem: Category = {
  id: "segamastersystem",
  names: ["Sega Master System", "Master System", "SMS"],
  igdbPlatformIds: [64],
  getApplication: () => aresMasterSystem,
  hasAnalogStick: false,
};

export const segagamegear: Category = {
  id: "segagamegear",
  names: ["Sega Game Gear", "Game Gear", "gg", "sgg"],
  igdbPlatformIds: [35],
  getApplication: () => aresGameGear,
  hasAnalogStick: false,
};

export const segamegadrive: Category = {
  id: "segamegadrive",
  names: ["Sega Mega Drive", "Mega Drive", "Sega Genesis", "Genesis", "smd"],
  igdbPlatformIds: [29],
  getApplication: () => aresMegaDrive,
  hasAnalogStick: false,
};

export const sega32x: Category = {
  id: "sega32x",
  names: [
    "Sega 32X",
    "32X",
    "Mega 32X",
    "Genesis 32X",
    "Mega Drive 32X",
    "Super 32X",
  ],
  igdbPlatformIds: [30],
  getApplication: () => aresSega32x,
  hasAnalogStick: false,
};

export const segacd: Category = {
  id: "segacd",
  names: ["Sega CD", "Mega CD", "Sega Mega CD", "smcd"],
  igdbPlatformIds: [78],
  getApplication: () => aresSegaCd,
  hasAnalogStick: false,
};

export const segamegald: Category = {
  id: "segamegald",
  names: [
    "Mega LD",
    "Sega Mega LD",
    "LaserActive Mega LD",
    "LaserActive Sega PAC",
    "Pioneer LaserActive Mega LD",
    "Pioneer LaserActive Sega PAC",
  ],
  igdbPlatformIds: [487],
  getApplication: () => aresSegaMegaLd,
  hasAnalogStick: false,
};

export const segadreamcast: Category = {
  id: "segadreamcast",
  names: ["Sega Dreamcast", "Dreamcast", "dc"],
  igdbPlatformIds: [23],
  getApplication: () => flycast,
  hasAnalogStick: true,
};

export const supernintendo: Category = {
  id: "supernintendo",
  names: [
    "Super Nintendo Entertainment System",
    "Super Nintendo",
    "SNES",
    "Super Famicom",
    "Super Family Computer",
    "sfc",
  ],
  igdbPlatformIds: [19, /** Super Famicom */ 58],
  getApplication: () => aresSuperNintendo,
  hasAnalogStick: false,
};

export const nintendods: Category = {
  id: "nintendods",
  names: ["Nintendo DS", "DS", "nds"],
  igdbPlatformIds: [20],
  getApplication: () => melonds,
  hasAnalogStick: false,
};

export const nintendo3ds: Category = {
  id: "nintendo3ds",
  names: ["Nintendo 3DS", "3DS", "n3ds"],
  igdbPlatformIds: [37, /** New Nintendo 3DS */ 137],
  getApplication: () => azahar,
  hasAnalogStick: true,
};

export const nintendogamecube: Category = {
  id: "nintendogamecube",
  names: ["Nintendo GameCube", "GameCube", "ngc", "gc"],
  igdbPlatformIds: [21],
  getApplication: () => dolphin,
  hasAnalogStick: true,
};

export const arcade: Category = {
  id: "arcade",
  names: ["Arcade"],
  igdbPlatformIds: [52, 79],
  getApplication: () => mame,
  hasAnalogStick: true,
};

export const nintendowii: Category = {
  id: "nintendowii",
  names: ["Nintendo Wii", "Wii"],
  igdbPlatformIds: [5],
  getApplication: () => dolphin,
  hasAnalogStick: true,
};

export const nintendowiiu: Category = {
  id: "nintendowiiu",
  names: ["Nintendo Wii U", "Wii U"],
  igdbPlatformIds: [41],
  getApplication: () => cemu,
  hasAnalogStick: true,
};

export const nintendoswitch: Category = {
  id: "nintendoswitch",
  names: ["Nintendo Switch", "Switch"],
  igdbPlatformIds: [130],
  getApplication: () => (isEdenForSwitch() ? eden : ryujinx),
  hasAnalogStick: true,
  settings: {
    emulator: {
      label: "Emulator",
      options: [
        { name: ryujinx.name, value: ryujinx.id },
        { name: eden.name, value: eden.id },
      ],
    },
  },
};

export const nintendoentertainmentsystem: Category = {
  id: "nintendoentertainmentsystem",
  names: [
    "Nintendo Entertainment System",
    "NES",
    "Famicom",
    "Family Computer",
    "fc",
  ],
  igdbPlatformIds: [18, /** Famicom Disc System */ 51, /** Famicom */ 99],
  getApplication: () => aresNES,
  hasAnalogStick: false,
};

export const nintendo64: Category = {
  id: "nintendo64",
  names: ["Nintendo 64", "N64"],
  igdbPlatformIds: [4],
  settings: {
    emulator: {
      label: "Emulator",
      options: [
        { name: aresNintendo64.name, value: aresNintendo64.id },
        { name: rosaliesMupenGui.name, value: rosaliesMupenGui.id },
      ],
    },
  },
  getApplication: () => (isRmgForN64() ? rosaliesMupenGui : aresNintendo64),
  hasAnalogStick: true,
};

export const nintendogameboy: Category = {
  id: "nintendogameboy",
  names: ["Nintendo Game Boy", "Game Boy", "GB"],
  igdbPlatformIds: [33, 22],
  settings: {
    emulator: {
      label: "Emulator",
      options: [
        { name: "ares Game Boy", value: gameBoySystemName },
        { name: "ares Game Boy Color", value: gameBoyColorSystemName },
      ],
    },
  },
  getApplication: () => (isGbcForGb() ? aresGameBoyColor : aresGameBoy),
  hasAnalogStick: false,
};

export const nintendogameboycolor: Category = {
  id: "nintendogameboycolor",
  names: ["Nintendo Game Boy Color", "Game Boy Color", "GBC"],
  igdbPlatformIds: [33, 22],
  getApplication: () => aresGameBoyColor,
  hasAnalogStick: false,
};

export const nintendogameboyadvance: Category = {
  id: "nintendogameboyadvance",
  names: ["Nintendo Game Boy Advance", "Game Boy Advance", "GBA"],
  igdbPlatformIds: [24],
  getApplication: () => aresGameBoyAdvance,
  hasAnalogStick: false,
};

export const segasaturn: Category = {
  id: "segasaturn",
  names: ["Sega Saturn", "Saturn", "ss"],
  igdbPlatformIds: [32],
  getApplication: () => mednafenSaturn,
  hasAnalogStick: true,
};

export const pcengine: Category = {
  id: "pcengine",
  names: [
    "NEC PC Engine",
    "PC Engine",
    "Turbo Grafx",
    "Turbo Grafx 16",
    "NEC Turbo Grafx 16",
    "CoreGrafx",
    "pce",
  ],
  igdbPlatformIds: [86],
  getApplication: () => aresPcEngine,
  hasAnalogStick: false,
};

export const pcenginecd: Category = {
  id: "pcenginecd",
  names: [
    "NEC PC Engine CD",
    "PC Engine CD",
    "NEC Turbo Grafx CD",
    "Turbo Grafx CD",
    "pcecd",
  ],
  igdbPlatformIds: [150],
  getApplication: () => mednafenPcEngineCD,
  hasAnalogStick: false,
};

export const pcenginesupergrafx: Category = {
  id: "pcenginesupergrafx",
  names: [
    "NEC PC Engine SuperGrafx",
    "PC Engine SuperGrafx",
    "NEC Super Grafx",
    "Super Grafx",
    "pcfx",
  ],
  igdbPlatformIds: [128],
  getApplication: () => aresSuperGrafx,
  hasAnalogStick: false,
};

export const neogeo: Category = {
  id: "neogeo",
  names: [
    "SNK Neo Geo",
    "Neo Geo",
    "SNK Neo Geo AES",
    "Neo Geo AES",
    "SNK Neo Geo MVS",
    "Neo Geo MVS",
    "ng",
    "aes",
    "mvs",
  ],
  igdbPlatformIds: [79, 80],
  getApplication: () => mameNeoGeo,
  hasAnalogStick: false,
};

export const neogeocd: Category = {
  id: "neogeocd",
  names: ["SNK Neo Geo CD", "Neo Geo CD", "ngcd"],
  igdbPlatformIds: [136],
  getApplication: () => mameNeoGeoCD,
  hasAnalogStick: false,
};

export const neogeopocket: Category = {
  id: "neogeopocket",
  names: ["SNK Neo Geo Pocket", "Neo Geo Pocket", "ngp"],
  igdbPlatformIds: [119, 120],
  settings: {
    emulator: {
      label: "Emulator",
      options: [
        { name: "ares Neo Geo Pocket", value: neoGeoPocketSystemName },
        {
          name: "ares Neo Geo Pocket Color",
          value: neoGeoPocketColorSystemName,
        },
      ],
    },
  },
  getApplication: () =>
    isNgpcForNgp() ? aresNeoGeoPocketColor : aresNeoGeoPocket,
  hasAnalogStick: false,
};

export const neogeopocketcolor: Category = {
  id: "neogeopocketcolor",
  names: ["SNK Neo Geo Pocket Color", "Neo Geo Pocket Color", "ngpc"],
  igdbPlatformIds: [119, 120],
  getApplication: () => aresNeoGeoPocketColor,
  hasAnalogStick: false,
};

export const dos: Category = {
  id: "dos",
  names: ["Microsoft DOS", "DOS", "MS DOS"],
  igdbPlatformIds: [13],
  getApplication: () => dosboxpure,
  hasAnalogStick: false,
};

export const scumm: Category = {
  id: "scumm",
  names: ["Scumm", "Scumm VM"],
  igdbPlatformIds: [/** PC */ 6, /** Dos */ 13],
  getApplication: () => scummvm,
  hasAnalogStick: true,
};

export const xbox: Category = {
  id: "xbox",
  names: ["Microsoft XBOX", "XBOX"],
  igdbPlatformIds: [11],
  getApplication: () => xemu,
  hasAnalogStick: true,
};

/**
 * This is not a real Category, it is just for convenience part of the categories.
 */
export const lastPlayed: Category = {
  id: "lastPlayed",
  names: ["Last Played"],
  igdbPlatformIds: [],
  getApplication: () => aresPcEngine,
  hasAnalogStick: true,
};

export const categories = {
  segamastersystem,
  segagamegear,
  segamegadrive,
  sega32x,
  segacd,
  segamegald,
  segasaturn,
  segadreamcast,
  nintendoentertainmentsystem,
  supernintendo,
  nintendogameboy,
  nintendogameboycolor,
  nintendogameboyadvance,
  nintendods,
  nintendo3ds,
  nintendo64,
  nintendogamecube,
  nintendowii,
  nintendowiiu,
  nintendoswitch,
  sonyplaystation,
  sonyplaystation2,
  sonyplaystation3,
  sonypsp,
  pcengine,
  pcenginecd,
  pcenginesupergrafx,
  arcade,
  neogeo,
  neogeocd,
  neogeopocket,
  neogeopocketcolor,
  scumm,
  dos,
  xbox,
  lastPlayed,
} satisfies Record<SystemId, Category>;

export const normalizeString = (a: string) =>
  a
    .toLowerCase()
    .replaceAll(" ", "")
    .replaceAll(/[`~!@#$%^&*()_|+\-=?;:'",.]/gi, "");

export const getCategoryDataByName = (name: string) =>
  Object.values(categories).find(
    ({ names, id }) =>
      id !== "lastPlayed" &&
      !!names.find(
        (categoryName) =>
          normalizeString(categoryName) === normalizeString(name),
      ),
  );
