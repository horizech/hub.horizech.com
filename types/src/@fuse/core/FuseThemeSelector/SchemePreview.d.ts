import { FuseThemeType } from "src/@fuse/core/FuseSettings/FuseSettings";
type SchemePreviewProps = {
    id: string;
    className?: string;
    onSelect: (T: FuseThemeType) => void;
    theme: FuseThemeType;
};
/**
 * The SchemePreview component is responsible for rendering a preview of a theme scheme.
 * It uses various MUI components to render the preview.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare function SchemePreview(props: SchemePreviewProps): import("react/jsx-runtime").JSX.Element;
export default SchemePreview;
