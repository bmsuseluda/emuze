import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgPlaystationOptions = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    id="playstationOptions_svg__Layer_1"
    data-name="Layer 1"
    viewBox="0 0 512 512"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth={0}
    width="1em"
    height="1em"
    aria-labelledby={titleId}
    {...props}
  >
    {title ? <title id={titleId}>{title}</title> : null}
    <defs id="playstationOptions_svg__defs1">
      <style id="style1">
        {
          ".playstationOptions_svg__cls-1{fill:currentColor;stroke:currentColor;stroke-miterlimit:10;stroke-width:20px}"
        }
      </style>
    </defs>
    <g
      id="playstationOptions_svg__g3"
      transform="matrix(3.35307 0 0 3.35307 -672.102 -52.783)"
    >
      <path
        id="playstationOptions_svg__line1"
        d="M215.55 92.38H340.5"
        className="playstationOptions_svg__cls-1"
      />
      <path
        id="playstationOptions_svg__line2"
        d="M215.55 58.78H340.5"
        className="playstationOptions_svg__cls-1"
      />
      <path
        id="playstationOptions_svg__line3"
        d="M215.55 125.99H340.5"
        className="playstationOptions_svg__cls-1"
      />
    </g>
  </svg>
);
SvgPlaystationOptions.displayName = "SvgPlaystationOptions";
export default SvgPlaystationOptions;
