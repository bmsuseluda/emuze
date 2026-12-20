import { normalizeNewLines } from "../../configFile.js";

export const defaultSettings = normalizeNewLines(`[scummvm]
gfx_mode=opengl
confirm_exit=false

[keymapper]
keymap_sdl-graphics_FULS=F11
keymap_global_MENU=F2`);
