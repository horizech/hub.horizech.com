export interface LazyLoadedSlices {
}
export declare function createRootReducer(): import("@reduxjs/toolkit").CombinedSliceReducer<{
    [x: string]: any;
}, {
    [x: string]: any;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../main/apps/calendar/calendarAppSlice").EventDialogType;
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
            data: import("../main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}>;
export declare const rootReducer: import("@reduxjs/toolkit").CombinedSliceReducer<{
    [x: string]: any;
}, {
    [x: string]: any;
    fuseDialog?: {
        open: boolean;
        children: string | import("react").ReactElement<any, string | import("react").JSXElementConstructor<any>>;
    };
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("../main/apps/calendar/calendarAppSlice").EventDialogType;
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
            data: import("../main/apps/scrumboard/ScrumboardApi").ScrumboardCard;
        };
    };
}>;
