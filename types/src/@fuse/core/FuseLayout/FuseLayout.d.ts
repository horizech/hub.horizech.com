import React from "react";
import { RouteMatch, RouteObject } from "react-router-dom";
import { FuseSettingsConfigType } from "src/@fuse/core/FuseSettings/FuseSettings";
import { themeLayoutsType } from "app/theme-layouts/themeLayouts";
export type FuseRouteObjectType = RouteObject & {
    settings?: FuseSettingsConfigType;
};
export type FuseRouteMatchType = RouteMatch & {
    route: FuseRouteObjectType;
};
type FuseLayoutProps = {
    layouts: themeLayoutsType;
    children?: React.ReactNode;
};
/**
 * FuseLayout
 * React frontend component in a React project that is used for layouting the user interface. The component
 * handles generating user interface settings related to current routes, merged with default settings, and uses
 * the new settings to generate layouts.
 */
declare function FuseLayout(props: FuseLayoutProps): import("react/jsx-runtime").JSX.Element;
export default FuseLayout;
