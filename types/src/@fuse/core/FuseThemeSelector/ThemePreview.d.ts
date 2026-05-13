import { FuseThemesType } from "src/@fuse/core/FuseSettings/FuseSettings";
export type FuseThemeOption = {
    id: string;
    section: FuseThemesType;
};
type ThemePreviewProps = {
    className?: string;
    onSelect?: (T: FuseThemeOption) => void;
    theme: FuseThemeOption;
};
/**
 * The ThemePreview component is responsible for rendering a preview of a theme scheme.
 * It uses various MUI components to render the preview.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare function ThemePreview(props: ThemePreviewProps): import("react/jsx-runtime").JSX.Element;
export default ThemePreview;
