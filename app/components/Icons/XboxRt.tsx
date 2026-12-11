import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgXboxRt = ({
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
    <path d="M231.55 212.48h-20v26.75h20.68c2.67 0 5-1.27 6.89-3.8a15.54 15.54 0 0 0 2.9-9.72q0-6.06-3.31-9.65c-2.2-2.38-4.59-3.58-7.16-3.58" />
    <path d="M397.58 109.35a26.66 26.66 0 0 0-25-17.14H148.22c-2.57 0-5 .71-7.57 1.09-29.33 4.41-14.58 32.38-13.66 35.17 8.75 26.71 43.61 149.18-17.11 245.72a31 31 0 0 1-1.95 2.73c-4.24 5.37-20.15 28.46 8.32 40.76a26.6 26.6 0 0 0 10.48 2.11h124.54a26.8 26.8 0 0 0 5.79-.64c21.19-4.62 142.54-37.09 154.86-176.15.05-.57.09-1.14.11-1.72.34-8.97 2.71-86.04-14.45-131.93M245.06 290.51l-18.75-31.57h-14.75v31.57H189v-97.88h44.12a28.4 28.4 0 0 1 12.75 2.89 33.9 33.9 0 0 1 10.13 7.59 35.4 35.4 0 0 1 6.69 10.61 31.5 31.5 0 0 1 2.41 12 34.1 34.1 0 0 1-4.27 16.69 30 30 0 0 1-5 6.68 29.8 29.8 0 0 1-6.69 5l21.51 36.4Zm109.33-78h-29.78v78H302v-78h-29.92v-19.88h82.31Z" />
  </svg>
);
SvgXboxRt.displayName = "SvgXboxRt";
export default SvgXboxRt;
