import { Button } from "../../components/Button/index.js";
import { GamepadButtonIcon } from "../../components/GamepadButtonIcon/index.js";
import {
  settingsButtonGamepadButtonId,
  settingsId,
} from "./settingsButtonId.js";
import { useGamepadConnected } from "../../hooks/useGamepadConnected/index.js";
import { useOpenSettings } from "./useOpenSettings.js";
import { IoSettingsSharp } from "react-icons/io5";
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
            <IoSettingsSharp />
          )
        }
      >
        Open Settings
      </Button>

      <SettingsLink isInFocus={isInFocus} />
    </>
  );
};
