import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoZr = ({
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
    <path d="M321.53 120H66.46v263.41h390.82V255.79c0-74.86-60.89-135.79-135.75-135.79M254.7 297.73h-75.31v-16.45L228.88 222h-47.62v-19.24h72.9v16.45l-47.08 59.26h47.62Zm59.21 0-15.65-26.35H286v26.35h-18.93V216h36.83a23.75 23.75 0 0 1 10.65 2.42 28.3 28.3 0 0 1 8.46 6.33 29.9 29.9 0 0 1 5.58 8.86 26.4 26.4 0 0 1 2 10 28.5 28.5 0 0 1-3.59 13.95 25 25 0 0 1-9.79 9.79l18 30.38Z" />
    <path d="M302.63 232.59H286v22.33h17.26a7.11 7.11 0 0 0 5.76-3.17 13 13 0 0 0 2.41-8.11 11.43 11.43 0 0 0-2.76-8.06 8.1 8.1 0 0 0-6.04-2.99" />
  </svg>
);
SvgNintendoZr.displayName = "SvgNintendoZr";
export default SvgNintendoZr;
