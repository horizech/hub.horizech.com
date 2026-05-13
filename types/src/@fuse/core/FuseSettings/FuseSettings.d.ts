/// <reference types="react" />
import { themeLayoutDefaultsProps } from "app/theme-layouts/themeLayoutConfigs";
import { Palette } from "@mui/material/styles/createPalette";
import { PartialDeep } from "type-fest";
export type FuseThemeType = {
    palette: PartialDeep<Palette>;
};
export type FuseThemesType = {
    [key: string]: FuseThemeType;
};
export type FuseSettingsConfigType = {
    layout: {
        style?: string;
        config?: PartialDeep<themeLayoutDefaultsProps>;
    };
    customScrollbars?: boolean;
    direction: "rtl" | "ltr";
    theme: {
        main: FuseThemeType;
        navbar: FuseThemeType;
        toolbar: FuseThemeType;
        footer: FuseThemeType;
    };
    defaultAuth?: string[];
    loginRedirectUrl: string;
};
declare function FuseSettings(): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseSettings>;
export default _default;
