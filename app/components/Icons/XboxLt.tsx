import * as React from "react";
import type { SVGProps } from "react";
import type { SVGRProps } from "../../types/svgProps.js";
const SvgXboxLt = ({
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
    <path d="M404.07 376.92a31 31 0 0 1-1.95-2.73c-60.72-96.54-25.86-219-17.11-245.72.92-2.79 15.68-30.76-13.66-35.17-2.54-.38-5-1.09-7.57-1.09H139.45a26.66 26.66 0 0 0-25 17.14c-17.16 45.89-14.79 123-14.45 131.94 0 .58.06 1.15.11 1.72 12.29 139.05 133.64 171.52 154.83 176.14a26.8 26.8 0 0 0 5.79.64h124.54a26.6 26.6 0 0 0 10.48-2.11c28.47-12.3 12.56-35.39 8.32-40.76m-156.35-86.41h-70v-97.88h22.58v78h47.42Zm68.93-78h-29.78v78h-22.61v-78h-29.91v-19.88h82.3Z" />
  </svg>
);
SvgXboxLt.displayName = "SvgXboxLt";
export default SvgXboxLt;
