import { ElementType, ReactNode } from "react";
type FuseExampleProps = {
    name?: string;
    raw?: string;
    currentTabIndex?: number;
    component: ElementType;
    iframe?: ReactNode;
    className: string;
};
/**
 * FuseExample component gives a visual display as well as code for a component example.
 * It consists of two tabs, a visual tab and code tab.
 */
declare function FuseExample(props: FuseExampleProps): import("react/jsx-runtime").JSX.Element;
export default FuseExample;
