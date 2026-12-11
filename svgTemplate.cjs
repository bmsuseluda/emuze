const propTypesTemplate = (
  { componentName, props, imports, exports, jsx },
  { tpl },
) => {
  return tpl`
  ${imports};
  import type { SVGRProps } from "../../types/svgProps.js";
  
  const ${componentName} = (${props}) => (
    ${jsx}
  );
  ${componentName}.displayName='${componentName}';
   
  ${exports};
  `;
};

module.exports = propTypesTemplate;
