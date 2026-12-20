import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoLeftStickClick = ({
  title,
  titleId,
  ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
  <svg
    data-name="Layer 1"
    viewBox="103.51 103.51 304.98 304.98"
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
    <path d="M338.13 98.67H173.87l81.8 68.53zM415.84 181.87H94.16a48 48 0 0 0-47.93 47.93v12.33a48 48 0 0 0 47.93 47.93h66v97.73a35.58 35.58 0 0 0 35.54 35.54h120.58a35.58 35.58 0 0 0 35.54-35.54v-97.73h64a48 48 0 0 0 47.93-47.93V229.8a48 48 0 0 0-47.91-47.93M295.21 359.06h-78.42V249.45h25.32v87.38h53.1Z" />
  </svg>
);
SvgNintendoLeftStickClick.displayName = "SvgNintendoLeftStickClick";
export default SvgNintendoLeftStickClick;
