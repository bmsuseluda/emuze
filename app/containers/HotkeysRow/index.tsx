import { ComponentProps, MouseEventHandler, useState } from "react";
import { createPortal } from "react-dom";
import { FormRow } from "../../components/FormRow/index.js";
import { Label } from "../../components/Label/index.js";
import { ScrollableDialog } from "../../components/ScrollableDialog/index.js";
import { BiSolidHot } from "react-icons/bi";
import { useGamepadConnected } from "../../hooks/useGamepadConnected/index.js";
import { Hotkey, HotkeyDefintion, InputDevice } from "../../types/hotkeys.js";
import { styled } from "../../../styled-system/jsx/factory.js";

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

interface Props extends Omit<ComponentProps<"button">, "onChange"> {
  hotkeys: (HotkeyDefintion & { id: Hotkey })[];
}

const label = "Hotkeys";

export const HotkeysRow = ({ hotkeys, ref, onClick }: Props) => {
  const [open, setOpen] = useState(false);

  const { gamepadType } = useGamepadConnected();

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
              const inputDevice: InputDevice = gamepadType || "keyboard";
              const hotkeyButtons = hotkey[inputDevice];
              const { id } = hotkey;
              return (
                <FormRow key={id}>
                  <Label style={{ minWidth: "30rem" }}>
                    <div>{id}</div>
                    <div>{hotkeyButtons}</div>
                  </Label>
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
        <div>
          <IconButton ref={ref} onClick={handleClick}>
            <BiSolidHot />
          </IconButton>
        </div>
      </Label>
    </FormRow>
  );
};
