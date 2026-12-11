import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoR = ({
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
    <path d="M345.27 159.15H39.12v193.7h433.76v-66.09a127.76 127.76 0 0 0-127.61-127.61M278 300.83l-18.75-31.57h-14.74v31.57H221.9v-97.89H266a28.35 28.35 0 0 1 12.75 2.9 33.9 33.9 0 0 1 10.14 7.58 35.8 35.8 0 0 1 6.69 10.58 31.5 31.5 0 0 1 2.42 12 34.1 34.1 0 0 1-1.11 8.75 33.6 33.6 0 0 1-3.17 7.93 30.4 30.4 0 0 1-5 6.69 30 30 0 0 1-6.69 5l21.51 36.4Z" />
    <path d="M264.49 222.8h-20v26.74h20.67q4 0 6.9-3.79A15.57 15.57 0 0 0 275 236q0-6.06-3.31-9.65t-7.2-3.55" />
  </svg>
);
SvgNintendoR.displayName = "SvgNintendoR";
export default SvgNintendoR;
