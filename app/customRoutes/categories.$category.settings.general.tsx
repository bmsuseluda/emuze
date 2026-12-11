import type { ComponentRef, MouseEvent } from "react";
import { useCallback } from "react";
import { Form, Outlet, redirect, useActionData } from "react-router";
import { FormBox } from "../components/FormBox/index.js";
import { ListActionBarLayout } from "../components/layouts/ListActionBarLayout/index.js";
import {
  importCategories,
  readCategories,
} from "../server/categories.server.js";
import { openFolderDialog } from "../server/openDialog.server.js";
import { readGeneral, writeGeneral } from "../server/settings.server.js";
import type { General } from "../types/jsonFiles/settings/general.js";
import { SettingsIcon } from "../components/SettingsIcon/index.js";
import { useFocus } from "../hooks/useFocus/index.js";
import type { FocusElement } from "../types/focusElement.js";
import type { Result } from "../hooks/useGamepadsOnGrid/index.js";
import { useGamepadsOnGrid } from "../hooks/useGamepadsOnGrid/index.js";
import fs from "node:fs";
import { log } from "../server/debug.server.js";
import type { Category } from "../types/jsonFiles/category.js";
import { readLastPlayed } from "../server/lastPlayed.server.js";
import type { SystemId } from "../server/categoriesDB.server/systemId.js";
import { ImportButton } from "../containers/ImportButton/index.js";
import type { ImportButtonId } from "../containers/ImportButton/importButtonId.js";
import {
  useInputBack,
  useInputConfirmation,
  useInputSettings,
} from "../hooks/useDirectionalInput/index.js";
import { FileDialogInputField } from "../containers/FileDialogTextInput/index.js";
import { useEnableFocusAfterAction } from "../hooks/useEnableFocusAfterAction/index.js";
import { useGamepadConnected } from "../hooks/useGamepadConnected/index.js";
import { CreateSystemFoldersDialogContainer } from "../containers/CreateSystemFoldersDialog/index.js";
import { CreateSystemFoldersButton } from "../containers/CreateSystemFoldersButton/index.js";
import type { CreateSystemFoldersButtonId } from "../containers/CreateSystemFoldersButton/createSystemFoldersButtonId.js";
import { createSystemFolders } from "../server/createSystemFolders.server.js";
import { Route } from "./+types/categories.$category.settings.general.js";
import { useCloseSettings } from "../hooks/useCloseSettings/index.js";

export const loader = () => {
  const general: General = readGeneral() || {};
  const categories = readCategories();

  const errors: Errors = {};

  if (general.categoriesPath?.length) {
    validateCategoriesPath(errors, general.categoriesPath);
  }

  return { ...general, categories, errors };
};

const importButtonId: ImportButtonId = "importAll";
const createSystemFoldersId: CreateSystemFoldersButtonId =
  "createSystemFolders";

const actionIds = {
  chooseCategoriesPath: "chooseCategoriesPath",
  chooseBiosPath: "chooseBiosPath",
  import: importButtonId,
  createSystemFolders: createSystemFoldersId,
};

type Errors = {
  categoriesPath?: string;
};

const validateCategoriesPath = (errors: Errors, categoriesPath?: string) => {
  const errorCategoriesPath = validatePath(categoriesPathLabel, categoriesPath);
  if (errorCategoriesPath) {
    errors.categoriesPath = errorCategoriesPath;
  }
};

const validateBiosPath = (errors: Errors, biosPath?: string) => {
  const errorBiosPath = validatePathExist(categoriesPathLabel, biosPath);
  if (errorBiosPath) {
    errors.categoriesPath = errorBiosPath;
  }
};

const validatePathRequired = (label: string, path?: string) => {
  if (!path || path.length === 0) {
    return `The ${label} is missing`;
  }

  return undefined;
};

const validatePathExist = (label: string, path?: string) => {
  if (!path || !fs.existsSync(path)) {
    return `The ${label} does not exist`;
  }

  return undefined;
};

const validatePath = (label: string, path?: string) => {
  const errorPathRequired = validatePathRequired(label, path);
  if (errorPathRequired) {
    return errorPathRequired;
  }
  const errorPathExist = validatePathExist(label, path);
  if (errorPathExist) {
    return errorPathExist;
  }

  return undefined;
};

const categoriesPathLabel = "Roms Path";
const biosPathLabel = "BIOS Path (Optional)";

type ActionReturn = {
  biosPath?: string;
  categoriesPath?: string;
  errors?: Errors;
};

const findCategoryToRedirect = (
  categories: Category[],
  systemId?: SystemId,
): SystemId => {
  const isSystemAvailable =
    systemId && categories.find((category) => category.id === systemId);
  const isLastPlayedAvailable = readLastPlayed().length > 0;

  if (isSystemAvailable) {
    return systemId;
  } else if (isLastPlayedAvailable) {
    return "lastPlayed";
  }

  return categories[0].id;
};

export const action = async ({ params, request }: Route.ActionArgs) => {
  const { category: systemId } = params as { category: SystemId };

  try {
    const form = await request.formData();
    const _actionId = form.get("_actionId");
    const biosPath = form.get("biosPath")?.toString();
    const categoriesPath = form.get("categoriesPath")?.toString();

    if (_actionId === actionIds.import) {
      const errors: Errors = {};

      validateCategoriesPath(errors, categoriesPath);

      if (Object.keys(errors).length > 0) {
        return { errors };
      }

      const fields: General = {
        ...readGeneral(),
        biosPath,
        categoriesPath,
      };

      writeGeneral(fields);
      try {
        await importCategories();
        const categories = readCategories();

        if (categories?.length > 0) {
          return redirect(
            `/categories/${findCategoryToRedirect(categories, systemId)}/settings/general?revalidate=true`,
          );
        }
        if (!categories || categories?.length === 0) {
          return {
            revalidateCategories: true,
            errors: {
              categoriesPath:
                "No supported Systems with Roms were found. The Roms need to be grouped by their System. E.g. 'Final Fantasy VII.chd' needs to be stored in a folder 'PlayStation'.",
            },
          };
        }
      } catch (error) {
        const categories = readCategories();

        if (categories?.length > 0) {
          return redirect(
            `/categories/${findCategoryToRedirect(categories, systemId)}/settings/general/errorDialog?revalidate=true`,
          );
        } else {
          throw error;
        }
      }

      return {
        biosPath,
        categoriesPath,
      };
    }

    if (_actionId === actionIds.createSystemFolders && categoriesPath) {
      const fields: General = {
        ...readGeneral(),
        biosPath,
        categoriesPath,
      };
      writeGeneral(fields);

      createSystemFolders();

      return {
        biosPath,
        categoriesPath,
      };
    }

    if (_actionId === actionIds.chooseBiosPath) {
      const newBiosPath = await openFolderDialog(
        "Select BIOS Folder",
        typeof biosPath === "string" ? biosPath : undefined,
      );
      if (newBiosPath) {
        const errors: Errors = {};
        validateBiosPath(errors, newBiosPath);
        if (Object.keys(errors).length > 0) {
          return { errors };
        }

        const fields: General = {
          ...readGeneral(),
          biosPath: newBiosPath,
          categoriesPath,
        };

        writeGeneral(fields);

        return fields;
      }
    }

    if (_actionId === actionIds.chooseCategoriesPath) {
      const newCategoriesPath = await openFolderDialog(
        "Select Roms Folder",
        categoriesPath,
      );
      if (newCategoriesPath) {
        return {
          biosPath,
          categoriesPath: newCategoriesPath,
        };
      }
    }
  } catch (e) {
    log("error", "general action", e);
    return redirect("errorDialog?revalidate=true");
  }

  return null;
};

export const ErrorBoundary = ({ error }: { error: Error }) => {
  console.error(error);
  return (
    <>
      <h2>Error!</h2>
      <p>{error.message}</p>
    </>
  );
};

const focus: FocusElement = "settingsMain";

export default function General({
  loaderData: defaultData,
}: Route.ComponentProps) {
  const newData = useActionData<ActionReturn>();

  const { disableGamepads, enableGamepads } = useGamepadConnected();

  // TODO: Maybe create specific files for gamepad controls
  const { isInFocus, switchFocusBack, switchFocus } =
    useFocus<FocusElement>(focus);

  const selectEntry = useCallback((entry: HTMLButtonElement) => {
    entry.focus();
  }, []);

  const goBack = useCallback(
    (resetSelected: () => void) => {
      resetSelected();
      switchFocusBack();
    },
    [switchFocusBack],
  );

  const onLeftOverTheEdge = useCallback(
    ({ resetSelected }: Result<ComponentRef<"button">>) => {
      goBack(resetSelected);
    },
    [goBack],
  );

  // TODO: check how to align gamepadsGrid navigation with native input usage (use navigation keys in text input)
  const {
    entryListRef,
    entriesRefCallback,
    selectedEntry,
    resetSelected,
    setSelectedEntry,
  } = useGamepadsOnGrid({
    onSelectEntry: selectEntry,
    isInFocus,
    onLeftOverTheEdge,
    loop: true,
  });

  const onBack = useCallback(() => {
    if (isInFocus) {
      goBack(resetSelected);
    }
  }, [isInFocus, resetSelected, goBack]);

  const onToggle = useCallback(() => {
    if (isInFocus) {
      selectedEntry.current?.click();
    }
  }, [isInFocus, selectedEntry]);

  const { handleClose } = useCloseSettings(focus);
  useInputSettings(handleClose);
  useInputConfirmation(onToggle);
  useInputBack(onBack);

  /* Set focus again after open file explorer */
  useEnableFocusAfterAction(() => {
    setTimeout(() => {
      enableGamepads();
    }, 100);
  }, [actionIds.chooseBiosPath, actionIds.chooseCategoriesPath]);

  const onOpenFileDialog = useCallback(
    (event: MouseEvent<ComponentRef<"button">>) => {
      if (!isInFocus) {
        switchFocus(focus);
        setSelectedEntry(event.currentTarget);
      }
      disableGamepads();
    },
    [disableGamepads, isInFocus, switchFocus, setSelectedEntry],
  );

  return (
    <>
      <ListActionBarLayout
        headline={{
          title: "General",
          icon: <SettingsIcon id="general" />,
        }}
      >
        <Form method="POST">
          <ListActionBarLayout.ListActionBarContainer
            list={
              <FormBox ref={entryListRef}>
                <li>
                  <FileDialogInputField
                    id="categoriesPath"
                    label={categoriesPathLabel}
                    defaultValue={defaultData?.categoriesPath}
                    newValue={newData?.categoriesPath}
                    defaultError={defaultData.errors.categoriesPath}
                    newError={newData?.errors?.categoriesPath}
                    actionId={actionIds.chooseCategoriesPath}
                    openDialogButtonRef={entriesRefCallback(0)}
                    onOpenFileDialog={onOpenFileDialog}
                  />
                </li>
                <li>
                  <FileDialogInputField
                    id="biosPath"
                    label={biosPathLabel}
                    defaultValue={defaultData?.biosPath}
                    newValue={newData?.biosPath}
                    actionId={actionIds.chooseBiosPath}
                    openDialogButtonRef={entriesRefCallback(1)}
                    onOpenFileDialog={onOpenFileDialog}
                  />
                </li>
              </FormBox>
            }
            actions={
              <>
                <ImportButton isInFocus={isInFocus} id={actionIds.import} />
                {(defaultData.categoriesPath || newData?.categoriesPath) && (
                  <CreateSystemFoldersButton
                    isInFocus={isInFocus}
                    id={actionIds.createSystemFolders}
                  />
                )}
              </>
            }
          />
        </Form>
      </ListActionBarLayout>
      <CreateSystemFoldersDialogContainer />
      <Outlet />
    </>
  );
}
