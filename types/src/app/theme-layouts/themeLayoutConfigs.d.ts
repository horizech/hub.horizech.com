import ThemeFormConfigTypes from "src/@fuse/core/FuseSettings/ThemeFormConfigTypes";
import { Layout1ConfigDefaultsType } from "./layout1/Layout1Config";
import { Layout2ConfigDefaultsType } from "./layout2/Layout2Config";
import { Layout3ConfigDefaultsType } from "./layout3/Layout3Config";
/**
 * The type definition for the theme layout defaults.
 */
export type themeLayoutDefaultsProps = Layout1ConfigDefaultsType | Layout3ConfigDefaultsType | Layout2ConfigDefaultsType;
/**
 * The type definition for the theme layout.
 */
export type themeLayoutProps = {
    title: string;
    defaults: themeLayoutDefaultsProps;
    form?: ThemeFormConfigTypes;
};
/**
 * The type definition for the theme layout configs.
 */
export type themeLayoutConfigsProps = {
    [key: string]: themeLayoutProps;
};
/**
 * The theme layout configs.
 */
declare const themeLayoutConfigs: themeLayoutConfigsProps;
export default themeLayoutConfigs;
