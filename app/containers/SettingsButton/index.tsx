import { Button } from "../../components/Button/index.js";
import { GamepadButtonIcon } from "../../components/GamepadButtonIcon/index.js";
import {
  settingsButtonGamepadButtonId,
  settingsId,
} from "./settingsButtonId.js";
import { useGamepadConnected } from "../../hooks/useGamepadConnected/index.js";
import { useOpenSettings } from "./useOpenSettings.js";
import { VscSettingsGear } from "react-icons/vsc";
import { SettingsLink } from "../SettingsLink/index.js";

interface Props {
  isInFocus: boolean;
}

export const SettingsButton = ({ isInFocus }: Props) => {
  useOpenSettings(isInFocus);
  const { gamepadType } = useGamepadConnected();

  return (
    <>
      <Button
        type="submit"
        id={settingsId}
        name="_actionId"
        value={settingsId}
        icon={
          gamepadType ? (
            <GamepadButtonIcon
              buttonId={settingsButtonGamepadButtonId}
              gamepadType={gamepadType}
            />
          ) : (
            <VscSettingsGear />
          )
        }
      >
        Open Settings
      </Button>

      <SettingsLink isInFocus={isInFocus} />
    </>
  );
};
