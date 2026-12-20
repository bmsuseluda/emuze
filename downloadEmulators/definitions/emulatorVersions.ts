import { ApplicationId } from "../../app/server/applicationsDB.server/applicationId.js";
import { isMac, isWindows } from "../../app/server/operationsystem.server.js";

export const emulatorVersions = {
  ares: "148",
  azahar: "2127.1",
  cemu: "2.6",
  dolphin: "2609b",
  dosboxpure: "1.0-preview8",
  duckstation: "0.1-7371",
  eden: "0.2.1",
  flycast: "2.7",
  mame: "0.289",
  mednafen: "1.32.1",
  melonds: "1.1",
  pcsx2: "2.8.2",
  ppsspp: "1.20.4",
  riverhorse: "1.5.0",
  rosaliesMupenGui: "0.9.1",
  rpcs3: "0.0.43-20541",
  ryujinx: "1.4.0",
  scummvm: "2026.4.0",
  xemu: "0.8.139",
} satisfies Record<ApplicationId, string>;

export type OperatingSystem = "Windows" | "Linux" | "Mac";
export interface Download {
  url: string;
  hash: string;
}
type EmulatorDownloads = Record<
  ApplicationId,
  Record<OperatingSystem, Download | null>
>;

export const emulatorDownloads = {
  ares: {
    Linux: {
      url: `https://github.com/pkgforge-dev/ares-emu-appimage/releases/download/v${emulatorVersions.ares}%402026-05-30_1780149007/ares-v${emulatorVersions.ares}-anylinux-x86_64.AppImage`,
      hash: "a3283ef645a25ab8458920e16a79a973fd02698eb2ee183f0a7b04a318467696",
    },
    Windows: {
      url: `https://github.com/ares-emulator/ares/releases/download/v${emulatorVersions.ares}/ares-windows-x64.zip`,
      hash: "fa97958e1d359e3fe254353f87b6508f2762a959d7eb264c69965ad002037298",
    },
    Mac: {
      url: `https://github.com/ares-emulator/ares/releases/download/v${emulatorVersions.ares}/ares-macos-universal.zip`,
      hash: "1ae232ab6de341210f171f51d84b311527eb1399060706589334a8a7de136bb0",
    },
  },
  azahar: {
    Linux: {
      url: `https://github.com/pkgforge-dev/Azahar-AppImage-Enhanced/releases/download/${emulatorVersions.azahar}%402026-12-08_1796714890/Azahar-${emulatorVersions.azahar}-anylinux-x86_64.AppImage`,
      hash: "09bb53bafe1bfd57d559e94c96099f6f14edfe96b5323241cc64b93bb55e9aad",
    },
    Windows: {
      url: `https://github.com/azahar-emu/azahar/releases/download/${emulatorVersions.azahar}/azahar-windows-mxe-${emulatorVersions.azahar}.zip`,
      hash: "36fb9a0c76b12cf9a539a4061fa51f421de6ec1f0cc377b6cef2f3089675fede",
    },
    Mac: {
      url: `https://github.com/azahar-emu/azahar/releases/download/${emulatorVersions.azahar}/azahar-macos-arm64-${emulatorVersions.azahar}.zip`,
      hash: "b4aa67f86ac69985d56f6e7e7d3b7e0c9e1e79411c761ace7f313a26aa839848",
    },
  },
  cemu: {
    Linux: {
      url: `https://github.com/pkgforge-dev/Cemu-AppImage-Enhanced/releases/download/${emulatorVersions.cemu}-4%402026-02-01_1769935971/Cemu-${emulatorVersions.cemu}-4-anylinux-x86_64.AppImage`,
      hash: "4b9276df7fb56198c6a54dfaa3afba6b69f0fb33b09ddbbbd2db10508e311f04",
    },
    Windows: {
      url: `https://github.com/cemu-project/Cemu/releases/download/v${emulatorVersions.cemu}/cemu-${emulatorVersions.cemu}-windows-x64.zip`,
      hash: "a6bcc2bc42a362d10213819948f3152fae7d47f70067f25939b51d3ddcfb0896",
    },
    Mac: {
      url: `https://github.com/cemu-project/Cemu/releases/download/v${emulatorVersions.cemu}/cemu-${emulatorVersions.cemu}-macos-12-x64.dmg`,
      hash: "698c4b298f94983e4d6c30e9687ba8ff05094dd3930837c5104cddc0b0a49e4e",
    },
  },
  dolphin: {
    Linux: {
      url: `https://github.com/pkgforge-dev/Dolphin-emu-AppImage/releases/download/${emulatorVersions.dolphin}%402026-12-02_1796196889/Dolphin_Emulator-${emulatorVersions.dolphin}-anylinux-x86_64.AppImage`,
      hash: "13e43bef88014e87611ac972420ba8ad1a9d5c64a4ff1eb9693a73a66fec8022",
    },
    Windows: {
      url: `https://dl.dolphin-emu.org/releases/${emulatorVersions.dolphin}/dolphin-${emulatorVersions.dolphin}-x64.7z`,
      hash: "926eb7594d885b4fba8fd9807058d90618efab4b3d75d1ef297022ba14925133",
    },
    Mac: {
      url: `https://dl.dolphin-emu.org/releases/${emulatorVersions.dolphin}/dolphin-${emulatorVersions.dolphin}-universal.dmg`,
      hash: "d7a3464ae2b71106e9bce9f53dfdbf5a6a3df2637ee8f3f78234f77653eb0a64",
    },
  },
  dosboxpure: {
    Linux: {
      url: `https://github.com/pkgforge-dev/DOSBox-Pure-Unleashed-AppImage/releases/download/9c4e2067a%402026-12-02_1796194995/DOSBox_Pure_Unleashed-9c4e2067a-anylinux-x86_64.AppImage`,
      hash: "e8d9dc79b03de681d6ae242e725b54b1c8470eb46c9c33a6ed0091a9992f67da",
    },
    Windows: {
      url: `https://codeberg.org/schelling/dosbox-pure-unleashed/releases/download/${emulatorVersions.dosboxpure}/dosbox_pure_unleashed-windows-64bit-${emulatorVersions.dosboxpure}.zip`,
      hash: "02450802b7b4f16b7d82a507e875c726ec1b751b974ce4480bf8ba7d6ea0e12e",
    },
    Mac: {
      url: `https://codeberg.org/schelling/dosbox-pure-unleashed/releases/download/${emulatorVersions.dosboxpure}/dosbox_pure_unleashed-macos-arm64-${emulatorVersions.dosboxpure}.zip`,
      hash: "fadcb2e5eb341a4c99c93bc9bd8b6422a5f7c943b3ee84a9bf319ce740030c40",
    },
  },
  duckstation: {
    Linux: {
      url: `https://github.com/pkgforge-dev/DuckStation-GPL-AppImage-Enhanced/releases/download/0.1.7465-7%402026-05-01_1777674496/DuckStation-0.1.7465-7-anylinux-x86_64.AppImage`,
      hash: "3902115dbff11cdd44133b34c24c2dfbcac35cda092bab9c8e61604158304b2b",
    },
    Windows: {
      url: `https://github.com/Kyuyrii/Duckstation-GPL3/releases/download/v${emulatorVersions.duckstation}/duckstation-windows-x64-release.zip`,
      hash: "b1036ea9dbf91609cef77daf03bdf2efce19b03ed3d6b4ea7c5c3396f5fc3b96",
    },
    Mac: {
      url: `https://github.com/Trixarian/duckstation-gpl/releases/download/preview/duckstation-mac-release.zip`,
      hash: "ba43916d31b495922c5089e4127c8f07df8fc05c712b985b823f43ead8ce1006",
    },
  },
  eden: {
    Linux: {
      url: `https://stable.eden-emu.dev/v${emulatorVersions.eden}/Eden-Linux-v${emulatorVersions.eden}-amd64-clang-pgo.AppImage`,
      hash: "7a28bf988b0648831989722bdbaa90ab31371b403808199813e0ea7c8b25ba6d",
    },
    Windows: {
      url: `https://stable.eden-emu.dev/v${emulatorVersions.eden}/Eden-Windows-v${emulatorVersions.eden}-amd64-clang-pgo.zip`,
      hash: "6c1b53ce325170a026cc0f87098380027dc6170d94ba95f913aab7596fd097cb",
    },
    Mac: {
      url: `https://stable.eden-emu.dev/v${emulatorVersions.eden}/Eden-macOS-v${emulatorVersions.eden}.dmg`,
      hash: "40575fc79a61550fbb9e332cbae94ccd20f5de20ff61b4b60fe1d42f2525c0b5",
    },
  },
  flycast: {
    Linux: {
      url: `https://github.com/pkgforge-dev/Flycast-AppImage-Enhanced/releases/download/${emulatorVersions.flycast}%402026-10-01_1790875174/Flycast-${emulatorVersions.flycast}-anylinux-x86_64.AppImage`,
      hash: "56407473faef14cf2a34d61c06419dbdca11fe1acebe729cdea4b70f8b169ecb",
    },
    Windows: {
      url: `https://github.com/flyinghead/flycast/releases/download/v${emulatorVersions.flycast}/flycast-win64-${emulatorVersions.flycast}.zip`,
      hash: "7edf489ba6b3053703a18ce8233767eb71a2d89e4bda0421b312c2167a739161",
    },
    Mac: {
      url: `https://github.com/flyinghead/flycast/releases/download/v${emulatorVersions.flycast}/flycast-macOS-${emulatorVersions.flycast}.zip`,
      hash: "dbd59cb88f52a95ea4de90693bb4ac156530452d5457f2cc4f656fdfd242fc26",
    },
  },
  mame: {
    Linux: {
      url: `https://github.com/pkgforge-dev/MAME-AppImage/releases/download/0.289-1%402026-09-01_1788278259/MAME-0.289-1-anylinux-x86_64.AppImage`,
      hash: "af7595453acdab0d290c90699ce3f999d653f1fa2820182ef628eb7dd2111b51",
    },
    Windows: {
      url: `https://github.com/mamedev/mame/releases/download/mame0289/mame0289b_x64.exe`,
      hash: "a1aa7912168c9d1b05e611906bc21b8b9be3935822aead36d12a1da363150b7d",
    },
    Mac: {
      url: `https://sdlmame.lngn.net/stable/mame0289-arm64.zip`,
      hash: "f1918569d10e214c57249ba2f784f6cc85e566c25bf15c50b693a8f43ce7e2d8",
    },
  },
  mednafen: {
    Linux: {
      url: `https://github.com/bmsuseluda/mednafen-sdl3/releases/download/v${emulatorVersions.mednafen}-1/mednafen-${emulatorVersions.mednafen}-1-x86_64.AppImage`,
      hash: "7c5a0e2d4616d7166d9bc0ec831500e6e0a88c58a0eb5023cbc3cbc25ab6c4f2",
    },
    Windows: {
      url: `https://github.com/bmsuseluda/mednafen-sdl3/releases/download/v${emulatorVersions.mednafen}-1/mednafen-${emulatorVersions.mednafen}-1-x86_64.zip`,
      hash: "6bfcafae7699ae2bf6f2d88b5f0038e2c68cd2549429a1e8518a4e6e1cc2a039",
    },
    Mac: null,
  },
  melonds: {
    Linux: {
      url: `https://github.com/pkgforge-dev/melonDS-AppImage-Enhanced/releases/download/1.1-2%402026-10-01_1790875607/melonDS-1.1-2-anylinux-x86_64.AppImage`,
      hash: "41915deccde84e0dc65fdee3f45980e17249145a410497b68ecfa7b20d057eed",
    },
    Windows: {
      url: `https://github.com/melonDS-emu/melonDS/releases/download/${emulatorVersions.melonds}/melonDS-${emulatorVersions.melonds}-windows-x86_64.zip`,
      hash: "9f3f8a244103be20b5b657af5b0ed1b2a66bb20a7181476a6d294c9a53d4f8c8",
    },
    Mac: {
      url: `https://github.com/melonDS-emu/melonDS/releases/download/${emulatorVersions.melonds}/melonDS-${emulatorVersions.melonds}-macOS-universal.zip`,
      hash: "79843a5e5cab93188bd11942bff5440b9505ee91c6f526f7e90c22e3cff6718d",
    },
  },
  pcsx2: {
    Linux: {
      url: `https://github.com/PCSX2/pcsx2/releases/download/v${emulatorVersions.pcsx2}/pcsx2-v${emulatorVersions.pcsx2}-linux-appimage-x64-Qt.AppImage`,
      hash: "0c46bb6a88aa2782b10853a7b07cf3387ba99cbef2b966372cd2315b8571abea",
    },
    Windows: {
      url: `https://github.com/PCSX2/pcsx2/releases/download/v${emulatorVersions.pcsx2}/pcsx2-v${emulatorVersions.pcsx2}-windows-x64-Qt.7z`,
      hash: "7dfc829ca1994cc1045ac49f05e39b6cf968b72e6a374c40e05c2a2b4ac200b4",
    },
    Mac: {
      url: `https://github.com/PCSX2/pcsx2/releases/download/v${emulatorVersions.pcsx2}/pcsx2-v${emulatorVersions.pcsx2}-macos-Qt.tar.xz`,
      hash: "3ed9eb40a33eae67134142c24255a079be444f0616ca29575a04a37981f7d426",
    },
  },
  ppsspp: {
    Linux: {
      url: `https://github.com/hrydgard/ppsspp/releases/download/v${emulatorVersions.ppsspp}/PPSSPP-v${emulatorVersions.ppsspp}-anylinux-x86_64.AppImage`,
      hash: "661c098e6b7f7610171a57b7c533ce8bba6f2312b71e76d61e850461973eba21",
    },
    Windows: {
      url: `https://www.ppsspp.org/files/${emulatorVersions.ppsspp.replaceAll(".", "_")}/ppsspp_win.zip`,
      hash: "a60f04ebdb0b5f1655422bd7f88349a46999b17ad5115d6ddb290c3934bd5163",
    },
    Mac: {
      url: `https://www.ppsspp.org/files/${emulatorVersions.ppsspp.replaceAll(".", "_")}/PPSSPP_macOS.dmg`,
      hash: "bad86fc544a2c2fc5795d6a5832a8925d6db43e5789fe507f742305aaa357e17",
    },
  },
  riverhorse: {
    Linux: {
      url: `https://github.com/thenotoriousfox/riverhorse/releases/download/v${emulatorVersions.riverhorse}/Riverhorse-x64.AppImage`,
      hash: "a33cf37cc02a4cca437baa0064b1e1ec528a9b583ed4fe618588f177caaec668",
    },
    Windows: {
      url: `https://github.com/thenotoriousfox/riverhorse/releases/download/v${emulatorVersions.riverhorse}/riverhorse-windows-x64-release.zip`,
      hash: "0fa54d0074035fbf77c5a75b2edbc58e937cfebc840927fa5a14ce690e87d5a9",
    },
    Mac: {
      url: `https://github.com/thenotoriousfox/riverhorse/releases/download/v${emulatorVersions.riverhorse}/riverhorse-mac-release.zip`,
      hash: "bdad83760339cb3587fad04397ce3488b75a1155dc710859cdf0a0196df3e03e",
    },
  },
  rosaliesMupenGui: {
    Linux: {
      url: `https://github.com/pkgforge-dev/RMG-AppImage-Enhanced/releases/download/${emulatorVersions.rosaliesMupenGui}-1%402026-11-04_1793785333/RMG-${emulatorVersions.rosaliesMupenGui}-1-anylinux-x86_64.AppImage`,
      hash: "46639c5a6d8bf0bde9889ee9edb53bff7423c19a836c2ab38fb21b507ecf6654",
    },
    Windows: {
      url: `https://github.com/Rosalie241/RMG/releases/download/v${emulatorVersions.rosaliesMupenGui}/RMG-Portable-Windows64-v${emulatorVersions.rosaliesMupenGui}.zip`,
      hash: "5c81292e5c17ed40381cbe1aea1b6fd61d7ef6be4307857f6135cbd3bacd297d",
    },
    Mac: null,
  },
  rpcs3: {
    Linux: {
      url: `https://github.com/RPCS3/rpcs3-binaries-linux/releases/download/build-4c17bf7589b2b894e71fe69e849b41761fc686cf/rpcs3-v${emulatorVersions.rpcs3}-4c17bf75_linux64.AppImage`,
      hash: "E5D36AFC54868B0DAB297BCF265C94AA156B44803D998DA43026FD8140DB2089",
    },
    Windows: {
      url: `https://github.com/RPCS3/rpcs3-binaries-win/releases/download/build-4c17bf7589b2b894e71fe69e849b41761fc686cf/rpcs3-v${emulatorVersions.rpcs3}-4c17bf75_win64_msvc.7z`,
      hash: "7C52D6E9D3EF43F48D7D58F8C390B275C6809928AC139CD3CB3292A1F8B5BEC7",
    },
    Mac: {
      url: `https://github.com/RPCS3/rpcs3-binaries-mac-arm64/releases/download/build-0ebb63697666a54b44a4de69ef222c4ecee0001a/rpcs3-v0.0.43-20623-0ebb6369_macos_aarch64.7z`,
      hash: "5a52a5237025b8b17abf9917ec8c0bf517f580bee5bfcbcbe52d95ce1f90161d",
    },
  },
  ryujinx: {
    Linux: {
      url: `https://git.ryujinx.app/projects/Ryubing/releases/download/${emulatorVersions.ryujinx}/ryujinx-${emulatorVersions.ryujinx}-x64.AppImage`,
      hash: "2f7ec35dc40308b16f5356264544ea1a763090ec19d707d951c1f9df30cd9218",
    },
    Windows: {
      url: `https://git.ryujinx.app/projects/Ryubing/releases/download/${emulatorVersions.ryujinx}/ryujinx-${emulatorVersions.ryujinx}-win_x64.zip`,
      hash: "e0af45d3aa00ca05efba2fed9cab5016fa2e303c9f20c5aff8028b5a10823a61",
    },
    Mac: {
      url: `https://git.ryujinx.app/projects/Ryubing/releases/download/${emulatorVersions.ryujinx}/ryujinx-${emulatorVersions.ryujinx}-macos_universal.app.tar.gz`,
      hash: "93d324e89101a29c00b499e53798c6d0732e416e08aeaf76b5ca484497864e94",
    },
  },
  scummvm: {
    Linux: {
      url: `https://github.com/pkgforge-dev/ScummVM-AppImage/releases/download/${emulatorVersions.scummvm}-1%402026-10-22_1792688032/ScummVM-${emulatorVersions.scummvm}-1-anylinux-x86_64.AppImage`,
      hash: "650e40d4c5143eee19461d3f0bc450e527899944cfd1e3560b7873e235dc0bac",
    },
    Windows: {
      url: `https://downloads.scummvm.org/frs/scummvm/${emulatorVersions.scummvm}/scummvm-${emulatorVersions.scummvm}-win32-x86_64.zip`,
      hash: "fb60cfc0828ed86ef24a60c04b9390676493ab85892d81c56d1de90367d56736",
    },
    Mac: {
      url: `https://downloads.scummvm.org/frs/scummvm/${emulatorVersions.scummvm}/scummvm-${emulatorVersions.scummvm}-macosx.dmg`,
      hash: " 5614527fa57ffce14773c69923b96eeb7b1b135bcd96bfe74640ca341cad4598",
    },
  },
  xemu: {
    Linux: {
      url: `https://github.com/pkgforge-dev/xemu-AppImage-Enhanced/releases/download/${emulatorVersions.xemu}%402026-10-22_1792688280/xemu-0.8.139-anylinux-x86_64.AppImage`,
      hash: "26620644f013d37c728e970276a0dd2f1b06a2f79eb96226d87cbfa7e0a98745",
    },
    Windows: {
      url: `https://github.com/xemu-project/xemu/releases/download/v${emulatorVersions.xemu}/xemu-win-x86_64-release.zip`,
      hash: "fbb14dd7ea08120ca9ec99c955758786645af16a5058250553b3b7d7592e8701",
    },
    Mac: {
      url: `https://github.com/xemu-project/xemu/releases/download/v${emulatorVersions.xemu}/xemu-${emulatorVersions.xemu}-macos-universal.zip`,
      hash: "9817aaa5e187a698416271a6ddc083a40d7ff5e09c3231cff32a692638c7427d",
    },
  },
} satisfies EmulatorDownloads;

export const getOperatingsSystem = (): OperatingSystem => {
  if (isWindows()) {
    return "Windows";
  }

  if (isMac()) {
    return "Mac";
  }

  return "Linux";
};
