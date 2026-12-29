import electronUpdater from "electron-updater";
import nodepath from "node:path";
import { readGeneral, writeGeneral } from "../../app/server/settings.server.js";
import { log } from "../../app/server/debug.server.js";
import { platform } from "node:os";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";

const showReleaseNotesOnStart = () => {
  const general = readGeneral();
  writeGeneral({ ...general, showReleaseNotesOnStart: true });
};

const appImagePath = process.env.APPIMAGE || "";

const { autoUpdater } = electronUpdater;

const updateWithElectronUpdater = () => {
  autoUpdater
    .checkForUpdatesAndNotify()
    .then((result) => {
      if (result) {
        log("info", "check for updates", {
          version: result.updateInfo.version,
          updateAvailable: result.isUpdateAvailable,
        });
      }
    })
    .catch((reason) => {
      log("error", "check for updates", reason);
    });
  autoUpdater.on("error", (error, message) => {
    log("error", "check for updates", error, message);
  });
  autoUpdater.on("download-progress", (info) => {
    log("debug", "update download progress", info);
  });
  autoUpdater.on("update-downloaded", ({ downloadedFile }) => {
    log("debug", "update downloaded", downloadedFile);
    showReleaseNotesOnStart();
  });
};

// TODO: Can be removed when migration from electron builder to sharun was successful
const appImageUpdateInformation = [
  "--update-info",
  "gh-releases-zsync|bmsuseluda|emuze|latest|*.AppImage.zsync",
];

const executeAppimageUpdater = (args: string[]) =>
  spawn(bundledAppimageUpdaterPath, [...appImageUpdateInformation, ...args], {
    stdio: ["inherit", "pipe", "inherit"],
  });

export const bundledAppimageUpdaterPath = nodepath.join(
  process.env.APPDIR || "",
  "updater",
  "linux",
  "appimageupdate-x86_64-linux",
);

const downloadUpdateLinux = () => {
  log("info", "download update");
  const appimageUpdater = executeAppimageUpdater([
    "--overwrite",
    "--remove-old",
    appImagePath,
  ]);

  appimageUpdater.stdout.on("data", (data) => {
    log("info", "download update", "stdout", data);
  });

  appimageUpdater.on("close", (code) => {
    log("info", "download update", "close", code);
    if (code === 0) {
      showReleaseNotesOnStart();
    }
  });
};

const updateAppImageUpdate = () => {
  if (appImagePath.length > 0) {
    log("info", "check for updates", appImagePath);

    const appimageUpdater = executeAppimageUpdater([
      "--check-for-update",
      appImagePath,
    ]);

    appimageUpdater.stdout.on("data", (data) => {
      log("info", "check for updates", "stdout", data);
    });

    appimageUpdater.on("close", (code) => {
      log("info", "check for updates", "close", code);

      if (code === 1) {
        downloadUpdateLinux();
      } else {
        log("info", "check for updates", "no update available");
      }
    });
  }
};

export const update = () => {
  const os = platform();

  if (os === "linux") {
    // TODO: Remove when appimageupdate is in released bundle
    if (
      existsSync(
        nodepath.join(process.env.APPDIR || "", "resources", "app-update.yml"),
      )
    ) {
      updateWithElectronUpdater();
    }

    updateAppImageUpdate();
  } else {
    updateWithElectronUpdater();
  }
};
