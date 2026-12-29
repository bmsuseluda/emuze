import type { ApplicationId } from "../app/server/applicationsDB.server/applicationId.js";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";

import {
  Download,
  emulatorDownloads,
  getOperatingsSystem,
  OperatingSystem,
} from "./definitions/emulatorVersions.js";
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
} from "node:fs";
import _7z from "7zip-min";
import { moveSync } from "fs-extra/esm";

import { downloadAndExtract, downloadFile } from "./utils/downloadFile.js";
import { removeFile } from "../app/server/readWriteData.server.js";
import { applications } from "./definitions/applications.js";
import { executeWithLogs } from "./utils/executeWithLogs.js";
import { makeFileExecutableLinux } from "./utils/makeFileExecutableLinux.js";
import { isLinux, isMac } from "../app/server/operationsystem.server.js";

const __dirname = import.meta.dirname;
const projectPath = join(__dirname, "..");

const emulatorsFolderPath = join(projectPath, "emulators");
export const latestEmulatorsPath = join(projectPath, "latestEmulators");

const downloadEmulator = (emulatorId: ApplicationId, downloadLink: string) => {
  const bundledPathRelative = applications[emulatorId].bundledPath;
  const bundledPath = join(emulatorsFolderPath, bundledPathRelative);

  if (!existsSync(bundledPath)) {
    const emulatorFolderPath = join(emulatorsFolderPath, emulatorId);

    if (!existsSync(bundledPath)) {
      mkdirSync(emulatorFolderPath, { recursive: true });

      if (downloadLink.toLowerCase().endsWith(".appimage")) {
        downloadAppImage(downloadLink, bundledPath);
      } else if (downloadLink.toLowerCase().endsWith(".7z")) {
        downloadAndExtract7z(downloadLink, emulatorFolderPath, bundledPath);
      } else if (downloadLink.toLowerCase().endsWith(".exe")) {
        downloadExe(downloadLink, emulatorFolderPath, bundledPath);
      } else if (downloadLink.toLowerCase().endsWith(".dmg")) {
        downloadAndExtractDmg(downloadLink, emulatorFolderPath, bundledPath);
      } else {
        downloadAndExtract(
          downloadLink,
          emulatorFolderPath,
          bundledPath,
          () => removeRootFolderIfNecessary(emulatorFolderPath),
          exitOnResponseCodeError(downloadLink),
        );
      }
    }
  }
};

const extractDmg = (dmgFilePath: string, outputFolder: string) => {
  const output = executeWithLogs("hdiutil", [
    "attach",
    "-nobrowse",
    "-readonly",
    dmgFilePath,
  ]);

  const mountName = output
    .split("/Volumes/")
    .at(-1)!
    .replace(/(\r\n|\n|\r)/gm, "");
  const mountPath = join("/Volumes", mountName);

  try {
    cpSync(mountPath, outputFolder, {
      recursive: true,
      force: true,
      preserveTimestamps: true,
      filter: (source) => {
        if (source.startsWith(join(mountPath, "Applications"))) {
          return false;
        }
        return true;
      },
    });
  } catch (err) {
    console.log(err);
    executeWithLogs("hdiutil", ["detach", mountPath]);
    throw err;
  }

  executeWithLogs("hdiutil", ["detach", mountPath]);
};

const downloadAndExtractDmg = (
  url: string,
  outputFolder: string,
  fileToCheck: string,
) => {
  const dmgFilePath = join(outputFolder, url.split("/").at(-1) || "");

  downloadFile(
    url,
    dmgFilePath,
    () => {
      extractDmg(dmgFilePath, outputFolder);
      rmSync(dmgFilePath, { recursive: true, force: true });
      if (!existsSync(fileToCheck)) {
        console.error(`${fileToCheck} does not exist`);
        process.exit(1);
      }
      console.log(`${url} extracted`);
    },
    () => {
      exitOnResponseCodeError(url)();
    },
  );
};

const downloadAndExtract7z = (
  url: string,
  outputFolder: string,
  fileToCheck: string,
) => {
  const zipFilePath = join(outputFolder, url.split("/").at(-1) || "");

  downloadFile(
    url,
    zipFilePath,
    () => {
      _7z.unpack(zipFilePath, outputFolder, (error) => {
        if (!error) {
          rmSync(zipFilePath, { recursive: true, force: true });
          removeRootFolderIfNecessary(outputFolder);
          if (!existsSync(fileToCheck)) {
            console.error(`${fileToCheck} does not exist`);
            process.exit(1);
          }
          console.log(`${url} extracted`);
        }
      });
    },
    () => {
      exitOnResponseCodeError(url)();
    },
  );
};

const exitOnResponseCodeError = (url: string) => () => {
  console.error(`error downloading ${url}`);
  rmSync(emulatorsFolderPath, { recursive: true, force: true });
  process.exit(1);
};

const downloadAppImage = (url: string, fileToCheck: string) => {
  downloadFile(
    url,
    fileToCheck,
    () => {
      makeFileExecutableLinux(fileToCheck);
    },
    () => {
      exitOnResponseCodeError(url)();
    },
  );
};

const downloadExe = (
  url: string,
  outputFolder: string,
  fileToCheck: string,
) => {
  const exeFilePath = join(outputFolder, url.split("/").at(-1) || "");

  downloadFile(
    url,
    exeFilePath,
    () => {
      setTimeout(() => {
        const output = executeWithLogs("start", [
          "/b",
          "/wait",
          exeFilePath,
          `-o"${outputFolder}"`,
          "-y",
        ]);
        console.log(output);
        console.log(outputFolder);
        console.log(exeFilePath);
        console.log(fileToCheck);
        rmSync(exeFilePath, { recursive: true, force: true });
        if (!existsSync(fileToCheck)) {
          console.error(`${fileToCheck} does not exist`);
          process.exit(1);
        }
        console.log(`${url} extracted`);
      }, 2000);
    },
    () => {
      exitOnResponseCodeError(url)();
    },
  );
};

const removeRootFolderIfNecessary = (folder: string) => {
  const files = readdirSync(folder);

  if (files.length === 1 && !files[0].endsWith(".app")) {
    const fileStats = statSync(join(folder, files[0]));
    if (fileStats.isDirectory()) {
      const tempFolder = join(folder, "..", `${basename(folder)}TempFolder`);

      renameSync(folder, tempFolder);
      const rootFolder = join(tempFolder, files[0]);
      moveSync(rootFolder, folder);

      removeFile(tempFolder);
    }
  }
};

const getEmulatorsManifestFromLatestArtifact = async (
  operatingSystem: OperatingSystem,
) => {
  // TODO: remove after first mac release
  if (!isMac() && !isLinux()) {
    const {
      default: emulatorsManifestFromLatestArtifact,
    }: {
      default: Record<ApplicationId, Download>;
    } = await import(
      pathToFileURL(
        join(
          latestEmulatorsPath,
          `emulators-${operatingSystem.toLowerCase()}.json`,
        ),
      ).href,
      { with: { type: "json" } }
    );

    return emulatorsManifestFromLatestArtifact;
  }

  return null;
};

export const downloadEmulators = async () => {
  const operatingSystem = getOperatingsSystem();
  const emulatorsManifestFromLatestArtifact =
    await getEmulatorsManifestFromLatestArtifact(operatingSystem);

  Object.entries(emulatorDownloads).forEach(
    ([emulatorId, emulatorDownload]) => {
      const donwloadManifest = emulatorDownload[operatingSystem];
      if (donwloadManifest) {
        const { url, hash } = donwloadManifest;
        const hashFromLatestArtifact =
          emulatorsManifestFromLatestArtifact?.[emulatorId as ApplicationId]
            ?.hash;

        if (hash === hashFromLatestArtifact) {
          console.log(`copy emulator from latest artifact: ${emulatorId}`);
          cpSync(
            join(latestEmulatorsPath, emulatorId),
            join(emulatorsFolderPath, emulatorId),
            {
              recursive: true,
              force: true,
              preserveTimestamps: true,
            },
          );
        } else {
          downloadEmulator(emulatorId as ApplicationId, url);
        }
      }
    },
  );
};
