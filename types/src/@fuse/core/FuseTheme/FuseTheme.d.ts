import { ReactNode } from "react";
import { Theme } from "@mui/material/styles/createTheme";
type FuseThemeProps = {
    children: ReactNode;
    direction: string;
    theme: Theme;
};
/**
 * The FuseTheme component is responsible for rendering the MUI ThemeProvider component with the specified theme and direction.
 * It also sets the direction of the document body and adds a class to the body based on the current theme mode.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare function FuseTheme(props: FuseThemeProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseTheme>;
export default _default;
