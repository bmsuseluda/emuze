import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgPlaystationR1 = ({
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
    <path d="M216.68 223.26h-20V250h20.68c2.67 0 5-1.26 6.9-3.79a15.57 15.57 0 0 0 2.89-9.72q0-6.06-3.31-9.65c-2.19-2.39-4.59-3.58-7.16-3.58" />
    <path d="m437.4 306.59-.34-3c-2.87-25.07-7.2-63-27.35-96-24.71-40.47-66.24-62.14-123.44-64.39h-60.56c-57.11 2.25-98.59 23.87-123.3 64.26-20.17 33-24.55 70.81-27.46 95.86l-.34 3a41.38 41.38 0 0 0 10.21 32.29 42.58 42.58 0 0 0 31.79 14.18h278.76a42.65 42.65 0 0 0 31.85-14.2 41 41 0 0 0 10.18-32m-207.21-5.3-18.75-31.58h-14.75v31.58h-22.61V203.4h44.12a28.4 28.4 0 0 1 12.8 2.9 33.9 33.9 0 0 1 10.13 7.58 35.6 35.6 0 0 1 6.69 10.62 31.5 31.5 0 0 1 2.41 12 34.6 34.6 0 0 1-1.1 8.75 34 34 0 0 1-3.17 7.93 29.84 29.84 0 0 1-11.72 11.72l21.51 36.4Zm107.73 0h-69.84v-20.82h24.43v-52.11a18.8 18.8 0 0 1-4.9 4.21 67 67 0 0 1-7.31 4 51.4 51.4 0 0 1-8.17 3.1 27.8 27.8 0 0 1-7.49 1.2v-21.5a19.4 19.4 0 0 0 7.57-2 65.5 65.5 0 0 0 8.77-4.73 74 74 0 0 0 7.49-5.42 18.3 18.3 0 0 0 4-4.22h23.56v77.4h21.85Z" />
  </svg>
);
SvgPlaystationR1.displayName = "SvgPlaystationR1";
export default SvgPlaystationR1;
