import { FuseNavItemType } from "src/@fuse/core/FuseNavigation/store/FuseNavItemType";
import { PartialDeep } from "type-fest";
import { Store } from "@reduxjs/toolkit";
export interface HWSNavigationInterface {
    reset(state: any): void;
    append: (item: FuseNavItemType, parentId?: string | null) => void;
    prepend: (item: FuseNavItemType, parentId?: string | null) => void;
    update: (id: string, item: PartialDeep<FuseNavItemType>) => void;
    remove: (id: string) => void;
    removeAll: () => void;
    set: (items: FuseNavItemType[]) => void;
    toggleNavbarDisplay: (display: boolean) => void;
}
declare class HWSNavigation {
    private store;
    private static instance;
    constructor(store: Store);
    static getInstance(store?: Store): HWSNavigation;
    append(item: FuseNavItemType, parentId?: string | null): void;
    prepend(item: FuseNavItemType, parentId?: string | null): void;
    update(id: string, item: PartialDeep<FuseNavItemType>): void;
    remove(id: string): void;
    removeAll(): void;
    reset(state: any): void;
    set(items: FuseNavItemType[]): void;
    toggleNavbarDisplay(display: boolean): void;
}
export default HWSNavigation;
