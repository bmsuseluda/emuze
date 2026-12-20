import { join, basename, extname } from "node:path";
import {
  downloadAndExtract,
  downloadFile,
} from "../downloadEmulators/utils/downloadFile.js";
import { copy, removeFile } from "../app/server/readWriteData.server.js";
import { existsSync, mkdirSync } from "node:fs";
import type { SystemId } from "../app/server/categoriesDB.server/systemId.js";

interface BiosDownloadDefinition {
  name: string;
  path: string;
  homepage: string;
  system: SystemId;
  /** only necessary if path points to archive */
  subPath?: string;
}

export const emulatorsBios: BiosDownloadDefinition[] = [
  {
    name: "neogeo-bios",
    system: "neogeo",
    homepage: "https://github.com/neogeo-projects/neogeo-bios",
    path: "https://github.com/neogeo-projects/neogeo-bios/releases/download/v0.0.2/neogeo-bios-mvs-us-v0.0.2.bin",
  },
  {
    name: "gba-bios",
    system: "nintendogameboyadvance",
    homepage: "https://github.com/ez-me/gba-bios",
    path: "https://github.com/ez-me/gba-bios/releases/download/1.0/gba_bios.bin",
  },
  {
    name: "PCSX Redux Openbios",
    system: "sonyplaystation",
    homepage: "https://pcsx-redux.consoledev.net/openbios/",
    path: "https://distrib.app/storage/assets/db5/78f/52d/8f1b06c13d064dc5f19507d89567ba3a1e6af63430ba1305a18919f/pcsx-redux-nightly-33554.20261204.1-x64.zip",
    subPath: "openbios.bin",
  },
  {
    name: "OpenPS2BIOS",
    system: "sonyplaystation2",
    homepage: "https://github.com/TamaribaEmu/OpenPS2BIOS",
    path: "https://github.com/TamaribaEmu/OpenPS2BIOS/releases/download/v0.7/OpenPS2BIOS-0.7.bin",
  },
  {
    name: "saturn-open-bios",
    system: "segasaturn",
    homepage: "https://github.com/viruztt/saturn-open-bios",
    path: "https://github.com/viruztt/saturn-open-bios/releases/download/v0.1.0/saturn-open-bios-v0.1.0.zip",
    subPath: "boot.rom",
  },
  {
    name: "OpenNCD-BIOS",
    system: "neogeocd",
    homepage: "https://github.com/Imaha486/OpenNCD-BIOS",
    path: "https://github.com/Imaha486/OpenNCD-BIOS/releases/download/v2.7/OpenNCD_BIOS_v2.7.zip",
    subPath: "neocd.bin",
  },
];

const __dirname = import.meta.dirname;

const biosFolderPath = join(__dirname, "..", "biosOpenSource");

const exitOnResponseCodeError = () => {
  process.exit(1);
};

const downloadBios = (url: string, fileToCheck: string) => {
  if (!existsSync(fileToCheck)) {
    downloadFile(
      url,
      fileToCheck,
      () => {},
      () => {
        exitOnResponseCodeError();
      },
    );
  }
};

const getTempFolderPath = (name: string) => join(biosFolderPath, "temp", name);

const copyFileAndRemoveTempFolder = (
  tempFolderPath: string,
  fileToCheck: string,
  url: string,
) => {
  const destination = join(tempFolderPath, basename(fileToCheck));
  if (existsSync(destination)) {
    copy(destination, fileToCheck);
  } else {
    const destinationSubFolder = join(
      tempFolderPath,
      basename(url).split(extname(url))[0],
      basename(fileToCheck),
    );
    copy(destinationSubFolder, fileToCheck);
  }
  removeFile(tempFolderPath);
};

const downloadAndExtractBios = (url: string, subPath: string) => {
  const fileToCheck = join(biosFolderPath, basename(subPath));
  const tempFolderPath = getTempFolderPath("");

  if (!existsSync(fileToCheck)) {
    downloadAndExtract(
      url,
      tempFolderPath,
      fileToCheck,
      () => copyFileAndRemoveTempFolder(tempFolderPath, fileToCheck, url),
      exitOnResponseCodeError,
    );
  }
};

export const downloadBiosOpenSource = () => {
  mkdirSync(biosFolderPath, { recursive: true });
  emulatorsBios.forEach(({ path, subPath }) => {
    if (subPath) {
      downloadAndExtractBios(path, subPath);
    } else {
      downloadBios(path, join(biosFolderPath, basename(path)));
    }
  });
};
