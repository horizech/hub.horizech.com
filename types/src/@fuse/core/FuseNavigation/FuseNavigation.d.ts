/// <reference types="react" />
import { FuseNavItemType } from "./store/FuseNavItemType";
export type FuseNavigationProps = {
    className?: string;
    dense?: boolean;
    active?: boolean;
    onItemClick?: (T: FuseNavItemType) => void;
    navigation?: FuseNavItemType[];
    layout?: "horizontal" | "vertical" | "vertical-2";
    firstLevel?: boolean;
    selectedId?: string;
    checkPermission?: boolean;
};
/**
 * FuseNavigation
 * Component for displaying a navigation bar which contains FuseNavItem components
 * and acts as parent for providing props to its children components
 */
declare function FuseNavigation(props: FuseNavigationProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseNavigation>;
export default _default;
