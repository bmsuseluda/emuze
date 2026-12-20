import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgPlaystationRightStickAll = ({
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
    <path d="m86.83 145.94-9.94-7.43L8.36 253.09 76.89 368.6l9.94-8.37c-21.28-29.17-34.06-66.48-34.06-107.14s12.78-77.98 34.06-107.15M363.11 85.83l7.43-9.94L256 7.36 140.46 75.89l8.36 9.94C178 64.54 215.3 51.77 256 51.77s77.94 12.77 107.11 34.06M428.2 363.61l9.94 7.43 68.53-114.57L438.14 141l-9.94 8.36c21.29 29.17 34.06 66.48 34.06 107.15s-12.77 77.93-34.06 107.1M147.89 428.31l-7.43 9.94L255 506.78l115.51-68.53-8.36-9.94C333 449.59 295.7 462.37 255 462.37s-77.94-12.78-107.11-34.06" />
    <path d="M256 83a173 173 0 1 0 173 173A173 173 0 0 0 256 83m0 289.17A116.13 116.13 0 1 1 372.13 256 116.27 116.27 0 0 1 256 372.13Z" />
    <path d="M256 159.87A96.13 96.13 0 1 0 352.13 256 96.25 96.25 0 0 0 256 159.87m21.72 148.68-21-35.4h-16.57v35.4H214.8V198.79h49.47a31.9 31.9 0 0 1 14.3 3.24 37.9 37.9 0 0 1 11.36 8.51 40 40 0 0 1 7.5 11.9 35.5 35.5 0 0 1 2.7 13.45 38.1 38.1 0 0 1-4.79 18.71 33.2 33.2 0 0 1-5.64 7.49 33.9 33.9 0 0 1-7.5 5.65l24.12 40.81Z" />
    <path d="M262.57 221.05h-22.42v30h23.19c3 0 5.57-1.41 7.73-4.25s3.25-6.47 3.25-10.9-1.24-8.14-3.71-10.82-5.16-4.03-8.04-4.03" />
  </svg>
);
SvgPlaystationRightStickAll.displayName = "SvgPlaystationRightStickAll";
export default SvgPlaystationRightStickAll;
