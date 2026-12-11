import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgPlaystationL1 = ({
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
    <path d="m452.43 312-.37-3.25c-3.11-27.21-7.81-68.32-29.63-104.08-26.69-43.75-71.61-67.17-133.5-69.6h-65.88c-61.79 2.43-106.66 25.78-133.36 69.42C67.86 240.15 63.1 281.23 60 308.41l-.37 3.23a43.9 43.9 0 0 0 10.83 34.23 45.12 45.12 0 0 0 33.73 15.05h303.7a45.25 45.25 0 0 0 33.79-15.07A43.45 43.45 0 0 0 452.43 312M250 301.29h-70V203.4h22.61v78H250Zm82.08 0h-69.86v-20.82h24.43v-52.11a18.8 18.8 0 0 1-4.9 4.21 67 67 0 0 1-7.31 4 51.4 51.4 0 0 1-8.17 3.1 27.8 27.8 0 0 1-7.49 1.2v-21.5a19.4 19.4 0 0 0 7.57-2 65.5 65.5 0 0 0 8.77-4.73 74 74 0 0 0 7.49-5.42 18.3 18.3 0 0 0 4-4.22h23.56v77.4h21.85Z" />
  </svg>
);
SvgPlaystationL1.displayName = "SvgPlaystationL1";
export default SvgPlaystationL1;
