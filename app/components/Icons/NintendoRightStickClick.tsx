import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgNintendoRightStickClick = ({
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
    <path d="m173.87 98.67 81.8 68.53 82.46-68.53zM262.57 271.64h-22.42v30h23.19q4.49 0 7.73-4.25a17.44 17.44 0 0 0 3.25-10.9c0-4.54-1.24-8.14-3.71-10.83s-5.16-4.02-8.04-4.02" />
    <path d="M415.84 181.87H94.16a48 48 0 0 0-47.93 47.93v12.33a48 48 0 0 0 47.93 47.93h66v97.73a35.58 35.58 0 0 0 35.54 35.54h120.58a35.58 35.58 0 0 0 35.54-35.54v-97.73h64a48 48 0 0 0 47.93-47.93V229.8a48 48 0 0 0-47.91-47.93M277.72 359.14l-21-35.41h-16.57v35.41H214.8V249.37h49.47a31.9 31.9 0 0 1 14.3 3.25 38.1 38.1 0 0 1 11.36 8.5 40.1 40.1 0 0 1 7.5 11.91 35.4 35.4 0 0 1 2.7 13.45 38.7 38.7 0 0 1-1.23 9.81 38 38 0 0 1-3.56 8.89 33 33 0 0 1-5.64 7.5 33.5 33.5 0 0 1-7.5 5.64l24.12 40.82Z" />
  </svg>
);
SvgNintendoRightStickClick.displayName = "SvgNintendoRightStickClick";
export default SvgNintendoRightStickClick;
