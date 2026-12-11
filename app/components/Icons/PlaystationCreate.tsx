import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgPlaystationCreate = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    id="playstationCreate_svg__Layer_1"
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
    <defs id="playstationCreate_svg__defs1">
      <style id="style1">
        {
          ".playstationCreate_svg__cls-1{fill:currentColor;stroke:currentColor;stroke-miterlimit:10;stroke-width:24px}"
        }
      </style>
    </defs>
    <g
      id="playstationCreate_svg__g3"
      transform="matrix(2.8955 0 0 2.8955 -402.735 -50.265)"
    >
      <path
        id="playstationCreate_svg__line1"
        d="m231.93 128.74-3.58-78.81"
        className="playstationCreate_svg__cls-1"
      />
      <path
        id="playstationCreate_svg__line2"
        d="m188.08 140.54-39.17-50.1"
        className="playstationCreate_svg__cls-1"
      />
      <path
        id="playstationCreate_svg__line3"
        d="m273.22 136.66 32.74-53.37"
        className="playstationCreate_svg__cls-1"
      />
    </g>
  </svg>
);
SvgPlaystationCreate.displayName = "SvgPlaystationCreate";
export default SvgPlaystationCreate;
