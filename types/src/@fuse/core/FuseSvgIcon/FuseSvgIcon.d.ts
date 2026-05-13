/// <reference types="react" />
import { BoxProps } from "@mui/system";
type FuseSvgIconProps = BoxProps & {
    fill?: string;
    xmlns?: string;
    viewBox?: string;
    size?: number | string;
    color?: "inherit" | "disabled" | "primary" | "secondary" | "action" | "error" | "info" | "success" | "warning";
};
/**
 * The FuseSvgIcon component is responsible for rendering an SVG icon with a specified size and color.
 * It uses various MUI components to render the icon.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare const FuseSvgIcon: import("react").ForwardRefExoticComponent<Omit<FuseSvgIconProps, "ref"> & import("react").RefAttributes<SVGSVGElement>>;
export default FuseSvgIcon;
