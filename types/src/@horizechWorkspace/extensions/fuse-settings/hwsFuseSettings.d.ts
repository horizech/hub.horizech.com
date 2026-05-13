import { Store } from "@reduxjs/toolkit";
import { FuseSettingsConfigType, FuseThemesType } from "@fuse/core/FuseSettings/FuseSettings";
export interface HWSFuseSettingsInterface {
    getCurrentSettings: () => FuseSettingsConfigType;
    getMainTheme: () => any;
    getDirection: () => "ltr" | "rtl";
    getState: () => any;
    subscribe<T>(selector: (state: any) => T, callback: (value: T) => void): () => void;
    setDefaultSettings: (settings: Partial<FuseSettingsConfigType>) => Promise<any>;
    changeTheme: (theme: FuseThemesType) => Promise<any>;
    toggleNavbar: (display: boolean) => Promise<any>;
    changeDirection: (direction: string) => Promise<any>;
}
declare class HWSFuseSettings implements HWSFuseSettingsInterface {
    private store;
    private static instance;
    private constructor();
    static getInstance(store?: Store): HWSFuseSettings;
    getCurrentSettings(): any;
    getMainTheme(): import("@mui/material").Theme;
    getDirection(): any;
    getState(): any;
    setDefaultSettings(settings: Partial<FuseSettingsConfigType>): Promise<any>;
    changeTheme(theme: FuseThemesType): Promise<any>;
    toggleNavbar(display: boolean): Promise<any>;
    changeDirection(direction: string): Promise<any>;
    subscribe<T>(selector: (state: any) => T, callback: (value: T) => void): () => void;
}
export default HWSFuseSettings;
