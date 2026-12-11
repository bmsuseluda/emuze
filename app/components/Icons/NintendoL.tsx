import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoL = ({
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
    <path d="M166.73 159.15A127.76 127.76 0 0 0 39.12 286.76v66.09h433.76v-193.7ZM294 301.29h-70V203.4h22.6v78H294Z" />
  </svg>
);
SvgNintendoL.displayName = "SvgNintendoL";
export default SvgNintendoL;
