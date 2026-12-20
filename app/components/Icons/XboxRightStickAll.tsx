import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgXboxRightStickAll = ({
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
    <path d="m89.83 145.94-9.94-7.43-68.53 114.58L79.89 368.6l9.94-8.37c-21.28-29.17-34.06-66.48-34.06-107.14s12.78-77.98 34.06-107.15M363.11 88.83l7.43-9.94L256 10.36 140.46 78.89l8.36 9.94C178 67.55 215.3 54.77 256 54.77s77.94 12.78 107.11 34.06M425.2 363.61l9.94 7.43 68.53-114.57L435.14 141l-9.94 8.36c21.28 29.17 34.06 66.48 34.06 107.15s-12.78 77.93-34.06 107.1M147.89 425.31l-7.43 9.94L255 503.78l115.51-68.53-8.36-9.94C333 446.59 295.7 459.37 255 459.37s-77.94-12.78-107.11-34.06" />
    <path d="M256 83a173 173 0 1 0 173 173A173 173 0 0 0 256 83m0 294.29A121.25 121.25 0 1 1 377.25 256 121.38 121.38 0 0 1 256 377.25Z" />
    <path d="M256 152.93A103.07 103.07 0 1 0 359.07 256 103.19 103.19 0 0 0 256 152.93m20.35 152.32-19.7-33.18h-15.5v33.18h-23.76V202.38h46.36a30 30 0 0 1 13.4 3 35.7 35.7 0 0 1 10.65 8 37.5 37.5 0 0 1 7 11.16 33.1 33.1 0 0 1 2.53 12.6 35.7 35.7 0 0 1-1.16 9.2 35.4 35.4 0 0 1-3.33 8.33 31.3 31.3 0 0 1-5.29 7 31.7 31.7 0 0 1-7 5.29l22.6 38.25Z" />
    <path d="M262.16 223.25h-21v28.1h21.73c2.8 0 5.22-1.32 7.24-4a16.36 16.36 0 0 0 3.05-10.22q0-6.37-3.48-10.14t-7.54-3.74" />
  </svg>
);
SvgXboxRightStickAll.displayName = "SvgXboxRightStickAll";
export default SvgXboxRightStickAll;
