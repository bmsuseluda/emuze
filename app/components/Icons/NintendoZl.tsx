import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoZl = ({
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
    <path d="M196.34 120c-74.85 0-135.75 60.9-135.75 135.76v127.65h390.82V120Zm61.89 177.7h-75.31v-16.42l49.5-59.28H184.8v-19.24h72.9v16.45l-47.09 59.26h47.62Zm70.85 0h-58.47V216h18.87v65.15h39.6Z" />
  </svg>
);
SvgNintendoZl.displayName = "SvgNintendoZl";
export default SvgNintendoZl;
