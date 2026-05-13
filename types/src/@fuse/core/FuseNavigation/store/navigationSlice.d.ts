import { Slice } from "@reduxjs/toolkit";
import { AppThunk, RootState } from "app/store/store";
import { PartialDeep } from "type-fest";
import { FuseFlatNavItemType, FuseNavItemType } from "src/@fuse/core/FuseNavigation/store/FuseNavItemType";
/**
 * Redux Thunk actions related to the navigation store state
 */
/**
 * Appends a navigation item to the navigation store state.
 */
export declare const appendNavigationItem: (item: FuseNavItemType, parentId?: string | null) => AppThunk;
/**
 * Prepends a navigation item to the navigation store state.
 */
export declare const prependNavigationItem: (item: FuseNavItemType, parentId?: string | null) => AppThunk;
/**
 * Adds a navigation item to the navigation store state at the specified index.
 */
export declare const updateNavigationItem: (id: string, item: PartialDeep<FuseNavItemType>) => AppThunk;
/**
 * Removes a navigation item from the navigation store state.
 */
export declare const removeNavigationItem: (id: string) => AppThunk;
export declare const removeAllNavigationItems: () => AppThunk;
export declare const selectNavigationAll: (state: {
    [x: string]: any;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
    };
    contactsApp?: {
        searchText: string;
    };
    fileManagerApp?: {
        selectedItemId: string;
    };
    mailboxApp?: {
        selectedMailIds: string[];
        searchText: string;
    };
    scrumboardApp?: {
        cardDialog: {
            open: boolean;
            data: import("../../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}) => FuseFlatNavItemType[], selectNavigationIds: (state: {
    [x: string]: any;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
    };
    contactsApp?: {
        searchText: string;
    };
    fileManagerApp?: {
        selectedItemId: string;
    };
    mailboxApp?: {
        selectedMailIds: string[];
        searchText: string;
    };
    scrumboardApp?: {
        cardDialog: {
            open: boolean;
            data: import("../../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}) => string[], selectNavigationItemById: (state: {
    [x: string]: any;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../../../../app/main/apps/calendar/calendarAppSlice").EventDialogType;
    };
    contactsApp?: {
        searchText: string;
    };
    fileManagerApp?: {
        selectedItemId: string;
    };
    mailboxApp?: {
        selectedMailIds: string[];
        searchText: string;
    };
    scrumboardApp?: {
        cardDialog: {
            open: boolean;
            data: import("../../../../app/main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}, id: string) => {
    type?: string;
    end?: boolean;
    id: string;
    title?: string;
    translate?: string;
    auth?: string | string[];
    subtitle?: string;
    icon?: string;
    iconClass?: string;
    url?: string;
    target?: string;
    disabled?: boolean;
    active?: boolean;
    exact?: boolean;
    badge?: import("../types/FuseNavBadgeType").FuseNavBadgeType;
    hasPermission?: boolean;
    children?: string[];
    order: string;
};
export declare const navigationSlice: Slice;
export declare const setNavigation: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<`${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPayload<any, `${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, any> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, any>, resetNavigation: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<`${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPayload<any, `${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, any> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, any>;
export declare const selectNavigation: (state: RootState) => FuseNavItemType[];
export declare const selectFlatNavigation: (state: RootState) => FuseFlatNavItemType[];
export type navigationSliceType = typeof navigationSlice;
declare const _default: import("redux").Reducer<any, import("redux").UnknownAction, any>;
export default _default;
