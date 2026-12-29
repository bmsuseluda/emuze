#!/bin/sh

set -eu

echo "Installing package dependencies..."
echo "---------------------------------------------------------------"
pacman -Syu --noconfirm  \
            nodejs-lts-krypton \
            npm \

echo "Installing debloated packages..."
echo "---------------------------------------------------------------"
get-debloated-pkgs --add-common --prefer-nano

npm install -g corepack
yarn
yarn app:dirLinux --publish=never
yarn packageLinuxEmulators
yarn shrinkBundleSize

mkdir -p ./AppDir/bin
mv -v  dist/linux-unpacked/emulators ./AppDir
mv -v  dist/linux-unpacked/biosOpenSource ./AppDir
mv -v  dist/linux-unpacked/CHANGELOG.md ./AppDir
mv -v  dist/linux-unpacked/updater ./AppDir
mv -v  dist/linux-unpacked/usr ./AppDir

cp -v  .github/scripts/.DirIcon ./AppDir
cp -v  .github/scripts/emuze.desktop ./AppDir

cp -rv dist/linux-unpacked/* ./AppDir/bin/