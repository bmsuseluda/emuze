import { Outlet } from "react-router";
import { SidebarMainLayout } from "../components/layouts/SidebarMainLayout/index.js";
import { SidebarNavigationLink } from "../containers/SidebarNavigationLink/index.js";
import { categories as settings } from "../server/settings.server.js";
import { useGamepadsOnSidebar } from "../hooks/useGamepadsOnSidebar/index.js";
import { SettingsIcon } from "../components/SettingsIcon/index.js";
import { useFocus } from "../hooks/useFocus/index.js";
import type { FocusElement } from "../types/focusElement.js";
import { useCallback, useEffect } from "react";
import { Dialog } from "../components/Dialog/index.js";
import { useImportButton } from "../containers/ImportButton/useImportButton.js";
import {
  useDirectionalInputRight,
  useInputBack,
  useInputConfirmation,
  useInputSettings,
} from "../hooks/useDirectionalInput/index.js";
import { CloseDialogContainer } from "../containers/CloseDialog/index.js";
import { useCreateSystemFoldersButton } from "../containers/CreateSystemFoldersButton/useCreateSystemFoldersButton.js";
import { Route } from "./+types/categories.$category.settings.js";
import { useAppearance } from "../hooks/useAppearance/index.js";
import { SystemId } from "../server/categoriesDB.server/systemId.js";
import { categories } from "../server/categoriesDB.server/index.js";
import { SystemIcon } from "../components/SystemIcon/index.js";
import { readCategory } from "../server/categoryDataCache.server.js";
import { useCloseSettings } from "../hooks/useCloseSettings/index.js";

export const loader = ({ params }: Route.LoaderArgs) => {
  const { category } = params;
  if (category) {
    const systemId = category as SystemId;
    const categoryName = readCategory(systemId)?.name;
    const system = categories[systemId];
    const application = system.getApplication();

    if (
      system.settings ||
      application.settings ||
      application.hotkeys ||
      application.hotkeyOverwrites
    ) {
      return { categoryName, settings, systemId };
    }
  }

  return { settings: settings.filter(({ id }) => id !== "advanced") };
};

const focus: FocusElement = "settingsSidebar";

export default function Index({
  loaderData: { settings, systemId, categoryName },
}: Route.ComponentProps) {
  const { collapseSidebar } = useAppearance();

  const { isInFocus, switchFocus, enableFocus, focusHistory } =
    useFocus<FocusElement>(focus);

  useEffect(() => {
    if (!isInFocus && !focusHistory.current.at(-1)?.includes("settings")) {
      enableFocus();
    }
    // Should be executed only once, therefore isInFocus can not be part of the dependency array
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { categoryLinksRefCallback } = useGamepadsOnSidebar(
    isInFocus,
    switchFocus,
    false,
  );

  const { handleClose } = useCloseSettings(focus);

  const switchToMain = useCallback(() => {
    if (isInFocus) {
      switchFocus("settingsMain");
    }
  }, [isInFocus, switchFocus]);

  useDirectionalInputRight(switchToMain);
  useInputConfirmation(switchToMain);
  useInputBack(handleClose);
  useInputSettings(handleClose);
  useImportButton(isInFocus, "importAll");
  useCreateSystemFoldersButton(isInFocus, "createSystemFolders");

  // TODO: think about if this should be a callback from useGamepadsOnSidebar
  const onLinkClick = useCallback(() => {
    if (!isInFocus) {
      enableFocus();
    }
  }, [isInFocus, enableFocus]);

  return (
    <Dialog
      open
      onClose={handleClose}
      size={collapseSidebar ? "small" : "medium"}
      maxHeight="small"
    >
      <SidebarMainLayout>
        <SidebarMainLayout.Sidebar
          headline="Settings"
          collapse={collapseSidebar}
        >
          {settings.map(({ id, name }, index) => {
            const icon =
              id === "advanced" ? (
                <SystemIcon id={systemId!} />
              ) : (
                <SettingsIcon id={id} />
              );

            const label = id === "advanced" ? categoryName || name : name;

            return (
              <li key={id}>
                <SidebarNavigationLink
                  to={id}
                  icon={icon}
                  aria-label={label}
                  ref={categoryLinksRefCallback(index)}
                  onClick={onLinkClick}
                  isFocused={isInFocus}
                >
                  {collapseSidebar ? undefined : label}
                </SidebarNavigationLink>
              </li>
            );
          })}
        </SidebarMainLayout.Sidebar>
        <SidebarMainLayout.Main>
          <Outlet />
        </SidebarMainLayout.Main>
      </SidebarMainLayout>
      <CloseDialogContainer />
    </Dialog>
  );
}
