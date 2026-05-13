export declare const useAppDispatch: import("react-redux").UseDispatch<import("redux-thunk").ThunkDispatch<{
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
}, undefined, import("redux").UnknownAction> & import("redux").Dispatch<import("redux").UnknownAction>>;
export declare const useAppSelector: import("react-redux").UseSelector<{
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
export declare const useAppStore: import("react-redux").UseStore<import("@reduxjs/toolkit").EnhancedStore<{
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
}, {}>, import("redux").StoreEnhancer<{}, {}>]>>>;
