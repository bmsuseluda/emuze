import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgXboxRightStickClick = ({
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
    <path d="m173.87 98.67 81.8 68.53 82.46-68.53zM262.57 271.64h-22.42v30h23.19q4.49 0 7.73-4.25a17.44 17.44 0 0 0 3.25-10.9q0-6.81-3.71-10.82t-8.04-4.03" />
    <path d="M415.84 191.87H94.16a38 38 0 0 0-37.93 37.93v12.33a38 38 0 0 0 37.93 37.93h76v107.73a25.61 25.61 0 0 0 25.54 25.54h120.58a25.61 25.61 0 0 0 25.54-25.54V280.06h74a38 38 0 0 0 37.93-37.93V229.8a38 38 0 0 0-37.91-37.93M277.72 359.14l-21-35.41h-16.57v35.41H214.8V249.37h49.47a31.9 31.9 0 0 1 14.3 3.25 38.1 38.1 0 0 1 11.36 8.5 40.1 40.1 0 0 1 7.5 11.91 35.4 35.4 0 0 1 2.7 13.45 38.7 38.7 0 0 1-1.23 9.81 38 38 0 0 1-3.56 8.89 33 33 0 0 1-5.64 7.5 33.5 33.5 0 0 1-7.5 5.64l24.12 40.82Z" />
  </svg>
);
SvgXboxRightStickClick.displayName = "SvgXboxRightStickClick";
export default SvgXboxRightStickClick;
