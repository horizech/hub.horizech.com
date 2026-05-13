import { Action, ThunkAction } from "@reduxjs/toolkit";
declare let currentReducer: import("@reduxjs/toolkit").CombinedSliceReducer<{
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
export type RootState = ReturnType<typeof currentReducer>;
export declare const makeStore: (preloadedState?: Partial<RootState>) => import("@reduxjs/toolkit").EnhancedStore<{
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
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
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
    }, undefined, import("redux").UnknownAction>;
}, {}>, import("redux").StoreEnhancer<{}, {}>]>>;
export declare const store: import("@reduxjs/toolkit").EnhancedStore<{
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
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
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
    }, undefined, import("redux").UnknownAction>;
}, {}>, import("redux").StoreEnhancer<{}, {}>]>>;
export type AppStore = typeof store;
export type AppDispatch = AppStore["dispatch"];
export type AppThunk<ThunkReturnType = void> = ThunkAction<ThunkReturnType, RootState, unknown, Action>;
export type AppAction<R = Promise<void>> = Action<string> | ThunkAction<R, RootState, unknown, Action<string>>;
export declare const createAppSelector: import("reselect").CreateSelectorFunction<typeof import("reselect").weakMapMemoize, typeof import("reselect").weakMapMemoize, {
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
export default store;
