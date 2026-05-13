import { ElementType } from 'react';
import './prism-languages';
type FuseHighlightProps = {
    async?: boolean;
    children: string | {
        default?: string;
    };
    component?: ElementType;
    className: string;
};
declare const _default: import("react").NamedExoticComponent<FuseHighlightProps & import("react").RefAttributes<HTMLDivElement> & import("@mui/system").MUIStyledCommonProps<import("@mui/material/styles").Theme>>;
export default _default;
