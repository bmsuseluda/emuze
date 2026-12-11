import { ComponentProps, MouseEventHandler, useState } from "react";
import { createPortal } from "react-dom";
import { FormRow } from "../../components/FormRow/index.js";
import { Label } from "../../components/Label/index.js";
import { ScrollableDialog } from "../../components/ScrollableDialog/index.js";
import { BiSolidHot } from "react-icons/bi";
import { useGamepadConnected } from "../../hooks/useGamepadConnected/index.js";
import { Hotkey, HotkeyDefintion, InputDevice } from "../../types/hotkeys.js";
import { styled } from "../../../styled-system/jsx/factory.js";
import { GamepadButtonIcon } from "../../components/GamepadButtonIcon/index.js";
import { sdlGamepadEmuzeButtonIdMapping } from "../../types/gamepad.js";
import { Typography } from "../../components/Typography/index.js";

export const IconButton = styled("button", {
  base: {
    cursor: "pointer",
    color: "color",

    "&:focus": {
      border: "none",
      outline: "none",
    },

    "& > svg": {
      width: "2",
      height: "auto",
      aspectRatio: "1",
      verticalAlign: "middle",
      flexShrink: "0",
    },
  },
});

const GamepadButtonIconRow = styled("div", {
  base: {
    display: "flex",
    alignItems: "center",
    gap: "1",

    "& > svg": {
      width: "2",
      height: "auto",
      aspectRatio: "1",
      verticalAlign: "middle",
      flexShrink: "0",
    },
  },
});

const LabelNotClickable = styled(Label, {
  base: {
    minWidth: "30rem",
    "&:hover": {
      cursor: "default",
    },
  },
});

interface Props extends Omit<ComponentProps<"button">, "onChange"> {
  hotkeys: (HotkeyDefintion & { id: Hotkey })[];
}

const label = "Hotkeys";

export const HotkeysRow = ({ hotkeys, ref, onClick }: Props) => {
  const [open, setOpen] = useState(false);

  const { gamepadType } = useGamepadConnected();
  const inputDevice: InputDevice = gamepadType || "keyboard";

  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    onClick?.(event);
    setOpen(true);
  };

  return (
    <FormRow>
      {open &&
        createPortal(
          <ScrollableDialog
            list={hotkeys.map((hotkey) => {
              const hotkeyButtons = hotkey[inputDevice];
              const { id, gamepadSdl } = hotkey;
              return (
                <FormRow key={id}>
                  <LabelNotClickable>
                    <div>{id}</div>
                    {gamepadType ? (
                      <GamepadButtonIconRow>
                        <GamepadButtonIcon
                          buttonId="back"
                          gamepadType={gamepadType}
                        />
                        <Typography>+</Typography>
                        <GamepadButtonIcon
                          buttonId={sdlGamepadEmuzeButtonIdMapping[gamepadSdl]}
                          gamepadType={gamepadType}
                        />
                      </GamepadButtonIconRow>
                    ) : (
                      <div>{hotkeyButtons}</div>
                    )}
                  </LabelNotClickable>
                </FormRow>
              );
            })}
            headline={{
              title: label,
              icon: <BiSolidHot />,
            }}
            onClose={() => {
              setOpen(false);
            }}
          />,
          document.body,
        )}
      <Label>
        {label}
        <IconButton ref={ref} onClick={handleClick}>
          <BiSolidHot />
        </IconButton>
      </Label>
    </FormRow>
  );
};
