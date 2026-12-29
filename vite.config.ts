import { defineConfig } from "vite";
import { reactRouter } from "@react-router/dev/vite";
import babel from "@rolldown/plugin-babel";
import devtoolsJson from "vite-plugin-devtools-json";

const ReactCompilerConfig = {};

export default defineConfig({
  server: {
    port: 3000,
    warmup: { clientFiles: ["./app/root.tsx"] },
    watch: {
      ignored: ["**/emulators/**", "**/biosOpenSource/**"],
    },
  },
  ssr: {
    noExternal: [],
  },
  optimizeDeps: {
    exclude: ["@kmamal/sdl", "@kmamal/sdl3", "node-hid"],
  },
  plugins: [
    devtoolsJson(),
    reactRouter(),
    babel({
      include: /\.[jt]sx?$/,
      plugins: [["babel-plugin-react-compiler", ReactCompilerConfig]],
    }),
  ],
});
