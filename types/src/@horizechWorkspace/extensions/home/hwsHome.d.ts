import { HorizechWorkspaceComponent } from "@horizechWorkspace/home/homeInterfaces";
import { Store } from "@reduxjs/toolkit";
export interface HWSHomeInterface {
    fetchHome: () => void;
    clearHome: () => void;
    getComponents: () => HorizechWorkspaceComponent[];
    getIsLoading: () => boolean;
    getFetchHomeState: () => string;
    reloadComponents: () => void;
    getAllComponentsLoadedState: () => "idle" | "loading" | "success" | "error";
    subscribe<T>(selector: (state: any) => T, callback: (value: T) => void): () => void;
    getState: () => any;
    getError: () => any;
}
declare class HWSHome implements HWSHomeInterface {
    private store;
    private static instance;
    private constructor();
    static getInstance(store?: Store): HWSHome;
    getError(): any;
    fetchHome(): void;
    clearHome(): void;
    getComponents(): any;
    getIsLoading(): any;
    getFetchHomeState(): any;
    reloadComponents(): void;
    getAllComponentsLoadedState(): "success" | "idle";
    getState(): any;
    subscribe<T>(selector: (state: any) => T, callback: (value: T) => void): () => void;
}
export default HWSHome;
