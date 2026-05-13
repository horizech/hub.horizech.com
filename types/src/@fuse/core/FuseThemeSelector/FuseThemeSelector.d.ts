/// <reference types="react" />
import { FuseThemeOption } from "src/@fuse/core/FuseThemeSelector/ThemePreview";
type FuseThemeSchemesProps = {
    onSelect?: (t: FuseThemeOption) => void;
    options: FuseThemeOption[];
};
/**
 * The FuseThemeSchemes component is responsible for rendering a list of theme schemes with preview images.
 * It uses the SchemePreview component to render each scheme preview.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare function FuseThemeSelector(props: FuseThemeSchemesProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseThemeSelector>;
export default _default;
