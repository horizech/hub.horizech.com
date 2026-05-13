/// <reference types="react" />
import { FuseNavItemType } from "./store/FuseNavItemType";
/**
 * Register a component to FuseNavItem.
 */
export declare function registerComponent<T = unknown>(name: string, Component: React.FC<T>): void;
export type FuseNavItemComponentProps = {
    type: string;
    item: FuseNavItemType;
    dense?: boolean;
    nestedLevel?: number;
    onItemClick?: (T: FuseNavItemType) => void;
    checkPermission?: boolean;
};
/**
Component to render NavItem depending on its type.
*/
export default function FuseNavItem(props: FuseNavItemComponentProps): import("react/jsx-runtime").JSX.Element;
