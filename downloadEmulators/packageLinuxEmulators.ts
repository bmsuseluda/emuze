import nodepath from "node:path";
import { fileURLToPath } from "node:url";
import _7z from "7zip-min";

const __dirname = nodepath.dirname(fileURLToPath(import.meta.url));
const distFolderPath = nodepath.join(__dirname, "..", "dist");
const emulatorsFolderPath = nodepath.join(
  distFolderPath,
  "linux-unpacked",
  "emulators",
);

const packageLinuxEmulators = async () => {
  await _7z.pack(
    emulatorsFolderPath,
    nodepath.join(distFolderPath, "emulators-linux-cache.7z"),
  );
};

packageLinuxEmulators();
