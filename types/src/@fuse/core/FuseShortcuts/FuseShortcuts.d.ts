/// <reference types="react" />
import { FuseFlatNavItemType } from "../FuseNavigation/store/FuseNavItemType";
type FuseShortcutsProps = {
    className?: string;
    navigation: FuseFlatNavItemType[];
    onChange: (T: string[]) => void;
    shortcuts?: string[];
    variant?: "horizontal" | "vertical";
};
/**
 * The FuseShortcuts component is responsible for rendering a list of shortcuts based on the navigation and shortcuts props.
 * It uses various MUI components to render the list items and search input.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare function FuseShortcuts(props: FuseShortcutsProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseShortcuts>;
export default _default;
