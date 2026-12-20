import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoPlus = ({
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
    <path d="M256 408.49c84.08 0 152.49-68.41 152.49-152.49S340.08 103.51 256 103.51 103.51 171.92 103.51 256 171.92 408.49 256 408.49m19.43-135.9v82.11h-33.18v-82.11h-82.11v-33.18h82.11V157.3h33.18v82.11h82.11v33.18Z" />
  </svg>
);
SvgNintendoPlus.displayName = "SvgNintendoPlus";
export default SvgNintendoPlus;
