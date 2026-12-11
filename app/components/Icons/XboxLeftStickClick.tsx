import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgXboxLeftStickClick = ({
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
    <path d="M415.84 191.87H94.16a38 38 0 0 0-37.93 37.93v12.33a38 38 0 0 0 37.93 37.93h76v107.73a25.61 25.61 0 0 0 25.54 25.54h120.58a25.61 25.61 0 0 0 25.54-25.54V280.06h74a38 38 0 0 0 37.93-37.93V229.8a38 38 0 0 0-37.91-37.93M295.21 359.06h-78.42V249.45h25.32v87.38h53.1ZM173.87 98.67l81.8 68.53 82.46-68.53z" />
  </svg>
);
SvgXboxLeftStickClick.displayName = "SvgXboxLeftStickClick";
export default SvgXboxLeftStickClick;
