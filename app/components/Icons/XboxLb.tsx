import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgXboxLb = ({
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
    <path d="m445.35 207.86-53.58-53.59a42.67 42.67 0 0 0-27.85-12.48c-50.9-2.74-207-4.61-293.92 67L52.63 333.48a33.13 33.13 0 0 0 32.81 37.7h317.43a30 30 0 0 0 27.38-17.73c9.79-21.82 24.93-61.54 29.22-106.37a48.91 48.91 0 0 0-14.12-39.22m-193.59 98.43h-70v-97.88h22.61v78h47.42Zm88.92-14.06a22.8 22.8 0 0 1-7.16 7.79 34.3 34.3 0 0 1-10.62 4.69 51 51 0 0 1-12.82 1.58h-47.7v-97.88h54.45a19.46 19.46 0 0 1 9.24 2.2 23.1 23.1 0 0 1 7 5.72 26.5 26.5 0 0 1 4.48 8 27.3 27.3 0 0 1 1.59 9.17 26.3 26.3 0 0 1-3.52 13.23 22.17 22.17 0 0 1-10.54 9.38 25.34 25.34 0 0 1 13.3 8.82q4.89 6.35 4.89 16.27a22.2 22.2 0 0 1-2.59 11.03" />
    <path d="M311 265.76h-26v21.37h25.09a9.93 9.93 0 0 0 7.31-2.9 10.24 10.24 0 0 0 2.89-7.58 11.7 11.7 0 0 0-2.62-7.72 8.24 8.24 0 0 0-6.67-3.17M313.8 245.49q2.9-2.48 2.9-7.72c0-3.21-.86-5.69-2.55-7.44a8.27 8.27 0 0 0-6.14-2.62H285V248h22.19a9.86 9.86 0 0 0 6.61-2.51" />
  </svg>
);
SvgXboxLb.displayName = "SvgXboxLb";
export default SvgXboxLb;
