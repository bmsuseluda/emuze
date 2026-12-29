import type { ComponentRef, MouseEvent } from "react";
import { useCallback, useRef } from "react";
import type { ActionFunction } from "react-router";
import { Form, Outlet } from "react-router";
import { FormBox } from "../components/FormBox/index.js";
import { ListActionBarLayout } from "../components/layouts/ListActionBarLayout/index.js";
import { useFocus } from "../hooks/useFocus/index.js";
import type { FocusElement } from "../types/focusElement.js";
import type { Result } from "../hooks/useGamepadsOnGrid/index.js";
import { useGamepadsOnGrid } from "../hooks/useGamepadsOnGrid/index.js";
import { CreateSystemFoldersDialogContainer } from "../containers/CreateSystemFoldersDialog/index.js";
import { Button } from "../components/Button/index.js";
import {
  useInputBack,
  useInputConfirmation,
  useInputSettings,
} from "../hooks/useDirectionalInput/index.js";
import {
  readAdvanced,
  SystemSetting,
  SystemSettings,
  writeAdvanced,
} from "../server/settings.server.js";
import {
  systemSettingsOrder,
  type Advanced,
  type SystemSettingsId,
} from "../types/jsonFiles/settings/advanced.js";
import { Route } from "./+types/categories.$category.settings.advanced.js";
import { SelectRow } from "../containers/SelectRow/index.js";
import { SystemId } from "../server/categoriesDB.server/systemId.js";
import { categories } from "../server/categoriesDB.server/index.js";
import { SystemIcon } from "../components/SystemIcon/index.js";
import { SystemSettingsIcon } from "../components/SystemSettingsIcon/index.js";
import { readCategory } from "../server/categoryDataCache.server.js";
import {
  Hotkey,
  HotkeyDefintion,
  hotkeyOrder,
  hotkeysDefinition,
} from "../types/hotkeys.js";
import { CheckboxRow } from "../containers/CheckboxRow/index.js";
import { HotkeysRow } from "../containers/HotkeysRow/index.js";
import { useCloseSettings } from "../hooks/useCloseSettings/index.js";

const off = 0;
const on = 1;

export const loader = ({ params }: Route.LoaderArgs) => {
  const { category } = params;
  if (category) {
    const systemId = category as SystemId;
    const advanced = readAdvanced();
    const name = readCategory(systemId)?.name || "Advanced";
    const { settings, getApplication } = categories[systemId];

    const defaults = advanced[systemId] || {};
    const {
      settings: applicationSettings,
      id: applicationId,
      hotkeys,
      hotkeyOverwrites,
    } = getApplication();
    const applicationDefaults = advanced[`${systemId}/${applicationId}`] || {};
    const defaultsMerged = {
      ...defaults,
      ...applicationDefaults,
    } as Record<SystemSettingsId, string>;

    const settingsUnsorted = { ...settings, ...applicationSettings };
    const settingsSorted: (SystemSetting & { id: SystemSettingsId })[] = [];
    systemSettingsOrder.forEach((id) => {
      const settingUnsorted = settingsUnsorted[id];
      if (settingUnsorted) {
        if (settingUnsorted.isSwitch && defaultsMerged[id]) {
          defaultsMerged[id] =
            `${defaultsMerged[id] === settingUnsorted.options[on].value}`;
        }
        settingsSorted.push({ ...settingUnsorted, id });
      }
    });

    const hotkeysUnsorted: Partial<Record<Hotkey, unknown>> = {
      ...hotkeys,
      ...hotkeyOverwrites,
      "Close Game": "Close Game",
    };
    const hotkeysSorted: (HotkeyDefintion & { id: Hotkey })[] = [];
    hotkeyOrder.forEach((id) => {
      const hotkeyUnsorted = hotkeysUnsorted[id];
      if (hotkeyUnsorted) {
        hotkeysSorted.push({ ...hotkeysDefinition[id], id });
      }
    });

    return {
      systemId,
      name,
      settings: settingsSorted,
      defaults: defaultsMerged,
      hotkeys: hotkeysSorted,
    };
  }

  return {};
};

const actionIds = {
  save: "save",
};

const getValueFromForm = (
  form: FormData,
  id: string,
  { options, isSwitch }: SystemSetting,
) => {
  const formValue = form.get(id);
  if (isSwitch) {
    return formValue === "on" ? options[on].value : options[off].value;
  }

  return formValue as string;
};

const prepareForSaving = (systemSettings: SystemSettings, form: FormData) =>
  Object.entries(systemSettings).reduce<Record<string, string>>(
    (accumulator, [id, systemSetting]) => {
      accumulator[id] = getValueFromForm(form, id, systemSetting);

      return accumulator;
    },
    {} as Record<string, string>,
  );

export const action: ActionFunction = async ({ request, params }) => {
  const form = await request.formData();
  const _actionId = form.get("_actionId");

  if (_actionId === actionIds.save) {
    const { category } = params;
    if (category) {
      const systemId = category as SystemId;
      const { settings, getApplication } = categories[systemId];
      const { settings: applicationSettings, id: applicationId } =
        getApplication();

      const fields: Advanced = {
        ...readAdvanced(),
      };

      if (settings) {
        fields[systemId] = prepareForSaving(settings, form);
      }

      if (applicationSettings) {
        fields[`${systemId}/${applicationId}`] = prepareForSaving(
          applicationSettings,
          form,
        );
      }

      writeAdvanced(fields);
    }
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

export default function Advanced({
  loaderData: { systemId, name, settings, defaults, hotkeys },
}: Route.ComponentProps) {
  const saveButtonRef = useRef<ComponentRef<"button">>(null);
  const { isInFocus, switchFocusBack, switchFocus } =
    useFocus<FocusElement>(focus);

  const selectEntry = useCallback((entry: ComponentRef<"button">) => {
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

  const onSave = useCallback(() => {
    setTimeout(() => {
      saveButtonRef.current?.click();
    }, 0);
  }, []);

  const onClick = useCallback(
    (event: MouseEvent<ComponentRef<"button">>) => {
      if (!isInFocus) {
        switchFocus(focus);
        setSelectedEntry(event.currentTarget);
      }
    },
    [isInFocus, switchFocus, setSelectedEntry],
  );

  const { handleClose } = useCloseSettings(focus);
  useInputSettings(handleClose);
  useInputConfirmation(onToggle);
  useInputBack(onBack);

  const emulatorKey = defaults?.emulator || "noEmulatorSwitch";

  return (
    <>
      <ListActionBarLayout
        headline={{
          title: name!,
          icon: <SystemIcon id={systemId!} />,
        }}
      >
        <Form method="POST">
          <ListActionBarLayout.ListActionBarContainer
            scrollSmooth
            list={
              <FormBox ref={entryListRef}>
                {hotkeys && (
                  <li>
                    <HotkeysRow
                      hotkeys={hotkeys}
                      ref={entriesRefCallback(0)}
                      onClick={onClick}
                    />
                  </li>
                )}
                {settings?.map(({ id, label, options, isSwitch }, index) => (
                  <li key={id}>
                    {isSwitch ? (
                      <CheckboxRow
                        id={id}
                        name={id}
                        defaultChecked={defaults?.[id] === "true"}
                        ref={entriesRefCallback(index + 1)}
                        onCheckedChange={onSave}
                        onClick={onClick}
                        aria-label={label}
                      />
                    ) : (
                      <SelectRow
                        id={id}
                        label={label}
                        icon={<SystemSettingsIcon id={id} />}
                        defaultValue={defaults?.[id]}
                        options={options}
                        ref={entriesRefCallback(index + 1)}
                        key={id === "emulator" ? null : `${emulatorKey}${id}`}
                        onClick={onClick}
                        onChange={onSave}
                      />
                    )}
                  </li>
                ))}
              </FormBox>
            }
          />
          <Button
            type="submit"
            name="_actionId"
            value={actionIds.save}
            ref={saveButtonRef}
            style={{ display: "none" }}
          >
            Save Settings
          </Button>
        </Form>
      </ListActionBarLayout>
      <CreateSystemFoldersDialogContainer />
      <Outlet />
    </>
  );
}
