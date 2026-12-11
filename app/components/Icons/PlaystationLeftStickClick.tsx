import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgPlaystationLeftStickClick = ({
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
    <path d="m173.87 98.67 81.8 68.53 82.46-68.53zM415.84 181.87H94.16a48 48 0 0 0-47.93 47.93v12.33a48 48 0 0 0 47.93 47.93h66v97.73a35.58 35.58 0 0 0 35.54 35.54h120.58a35.58 35.58 0 0 0 35.54-35.54v-97.73h64a48 48 0 0 0 47.93-47.93V229.8a48 48 0 0 0-47.91-47.93m-161.52 141H198.2V243.2h15.49v66.11h40.63Zm57.41-13.29a20.6 20.6 0 0 1-5.84 7.24 27.5 27.5 0 0 1-9.15 4.61 42 42 0 0 1-12.12 1.62 38.7 38.7 0 0 1-15.1-2.75 28.14 28.14 0 0 1-10.94-8l8.53-10.67a20.54 20.54 0 0 0 7 5.73 22.4 22.4 0 0 0 10.1 2q6.84 0 10.44-2.69t3.59-8.31a10.59 10.59 0 0 0-4.15-9q-4.16-3.13-12.57-3.14h-3.15V275h3.48q7 0 10.78-3.08a9.74 9.74 0 0 0 3.77-7.92c0-3.07-1-5.35-3.14-6.85a13.73 13.73 0 0 0-8.19-2.25 18.25 18.25 0 0 0-9.26 2.36 18.6 18.6 0 0 0-6.68 6.62l-9.43-10.55a18.3 18.3 0 0 1 4.49-4.65 31.3 31.3 0 0 1 6.34-3.6 39.3 39.3 0 0 1 7.69-2.35 43 43 0 0 1 8.53-.85 35.3 35.3 0 0 1 10.44 1.46 26.6 26.6 0 0 1 8.14 4 17.94 17.94 0 0 1 5.27 6.23 17.7 17.7 0 0 1 1.86 8.14 19.9 19.9 0 0 1-1 6.4 18.5 18.5 0 0 1-2.91 5.5 18 18 0 0 1-4.55 4.15 16 16 0 0 1-5.78 2.25 17.9 17.9 0 0 1 11.28 6.67 20.74 20.74 0 0 1 4.32 13.3 21.54 21.54 0 0 1-2.09 9.62Z" />
  </svg>
);
SvgPlaystationLeftStickClick.displayName = "SvgPlaystationLeftStickClick";
export default SvgPlaystationLeftStickClick;
