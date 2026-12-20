import type { ReactNode, SVGProps } from "react";
import Xboxa from "../Icons/Xboxa.js";
import type { SVGRProps } from "../../types/svgProps.js";
import Xboxb from "../Icons/Xboxb.js";
import Xboxx from "../Icons/Xboxx.js";
import Xboxy from "../Icons/Xboxy.js";
import XboxMenu from "../Icons/XboxMenu.js";
import XboxView from "../Icons/XboxView.js";
import XboxLb from "../Icons/XboxLb.js";
import XboxRb from "../Icons/XboxRb.js";
import XboxLt from "../Icons/XboxLt.js";
import XboxRt from "../Icons/XboxRt.js";
import XboxLeftStickClick from "../Icons/XboxLeftStickClick.js";
import XboxRightStickClick from "../Icons/XboxRightStickClick.js";
import PlaystationCross from "../Icons/PlaystationCross.js";
import PlaystationCircle from "../Icons/PlaystationCircle.js";
import PlaystationSquare from "../Icons/PlaystationSquare.js";
import PlaystationTriangle from "../Icons/PlaystationTriangle.js";
import PlaystationOptions from "../Icons/PlaystationOptions.js";
import PlaystationCreate from "../Icons/PlaystationCreate.js";
import PlaystationL1 from "../Icons/PlaystationL1.js";
import PlaystationL2 from "../Icons/PlaystationL2.js";
import PlaystationR1 from "../Icons/PlaystationR1.js";
import PlaystationR2 from "../Icons/PlaystationR2.js";
import PlaystationLeftStickClick from "../Icons/PlaystationLeftStickClick.js";
import PlaystationRightStickClick from "../Icons/PlaystationRightStickClick.js";
import NintendoMinus from "../Icons/NintendoMinus.js";
import NintendoPlus from "../Icons/NintendoPlus.js";
import NintendoL from "../Icons/NintendoL.js";
import NintendoR from "../Icons/NintendoR.js";
import NintendoZl from "../Icons/NintendoZl.js";
import NintendoZr from "../Icons/NintendoZr.js";
import NintendoRightStickClick from "../Icons/NintendoRightStickClick.js";
import NintendoLeftStickClick from "../Icons/NintendoLeftStickClick.js";
import type { ButtonId, GamepadType } from "../../types/gamepad.js";

interface IconMappingProps extends SVGProps<SVGSVGElement>, SVGRProps {}

const iconMapping: Record<
  GamepadType,
  Partial<Record<ButtonId, (props: IconMappingProps) => ReactNode>>
> = {
  PlayStation: {
    a: PlaystationCross,
    b: PlaystationCircle,
    x: PlaystationSquare,
    y: PlaystationTriangle,
    back: PlaystationCreate,
    start: PlaystationOptions,
    leftShoulder: PlaystationL1,
    leftTrigger: PlaystationL2,
    rightShoulder: PlaystationR1,
    rightTrigger: PlaystationR2,
    leftStick: PlaystationLeftStickClick,
    rightStick: PlaystationRightStickClick,
  },
  Nintendo: {
    a: Xboxb,
    b: Xboxa,
    x: Xboxy,
    y: Xboxx,
    back: NintendoMinus,
    start: NintendoPlus,
    leftShoulder: NintendoL,
    leftTrigger: NintendoZl,
    rightShoulder: NintendoR,
    rightTrigger: NintendoZr,
    leftStick: NintendoLeftStickClick,
    rightStick: NintendoRightStickClick,
  },
  XBox: {
    a: Xboxa,
    b: Xboxb,
    x: Xboxx,
    y: Xboxy,
    back: XboxView,
    start: XboxMenu,
    leftShoulder: XboxLb,
    leftTrigger: XboxLt,
    rightShoulder: XboxRb,
    rightTrigger: XboxRt,
    leftStick: XboxLeftStickClick,
    rightStick: XboxRightStickClick,
  },
  Steam: {
    a: Xboxa,
    b: Xboxb,
    x: Xboxx,
    y: Xboxy,
    back: XboxView,
    start: XboxMenu,
    leftShoulder: PlaystationL1,
    leftTrigger: PlaystationL2,
    rightShoulder: PlaystationR1,
    rightTrigger: PlaystationR2,
    leftStick: PlaystationLeftStickClick,
    rightStick: PlaystationRightStickClick,
  },
};

interface Props {
  buttonId: ButtonId;
  gamepadType?: GamepadType;
}

export const GamepadButtonIcon = ({
  buttonId: buttonIndex,
  gamepadType = "XBox",
}: Props) => {
  const Icon = iconMapping[gamepadType][buttonIndex];

  return Icon ? <Icon /> : null;
};
