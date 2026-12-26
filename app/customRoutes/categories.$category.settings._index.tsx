import type { LoaderFunction } from "react-router";
import { redirect } from "react-router";
import { SystemId } from "../server/categoriesDB.server/systemId.js";
import { categories } from "../server/categoriesDB.server/index.js";
import { readGeneral } from "../server/settings.server.js";
import { existsSync } from "node:fs";

export const loader: LoaderFunction = ({ params }) => {
  const { category } = params;
  const general = readGeneral();

  if (
    category &&
    general?.categoriesPath &&
    existsSync(general.categoriesPath)
  ) {
    const systemId = category as SystemId;
    const system = categories[systemId];
    const application = system.getApplication();

    if (
      system.settings ||
      application.settings ||
      application.hotkeys ||
      application.hotkeyOverwrites
    ) {
      throw redirect("advanced");
    }
  }

  throw redirect("general");
};
