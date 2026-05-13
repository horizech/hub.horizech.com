import { ReactNode } from "react";
import * as React from "react";
import { FuseFlatNavItemType } from "../FuseNavigation/store/FuseNavItemType";
/**
 * Props for FuseSearch component
 */
type FuseSearchProps = {
    className?: string;
    navigation: FuseFlatNavItemType[];
    variant?: "basic" | "full";
    trigger?: ReactNode;
    placeholder?: string;
    noResults?: string;
};
/**
 * FuseSearch component
 */
declare function FuseSearch(props: FuseSearchProps): import("react/jsx-runtime").JSX.Element;
declare const _default: React.MemoExoticComponent<typeof FuseSearch>;
export default _default;
