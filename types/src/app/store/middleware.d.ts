export declare const dynamicMiddleware: import("redux").Middleware<import("@reduxjs/toolkit").DynamicDispatch, any, import("redux").Dispatch<import("redux").UnknownAction>>;
export declare const addAppMiddleware: import("@reduxjs/toolkit").AddMiddleware<{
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
}, import("redux-thunk").ThunkDispatch<{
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
export declare const withAppMiddleware: {
    type: "dynamicMiddleware/add";
    match: (action: unknown) => action is import("@reduxjs/toolkit").PayloadAction<import("redux").Middleware<any, {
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
    }, import("redux-thunk").ThunkDispatch<{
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
    }, undefined, import("redux").UnknownAction> & import("redux").Dispatch<import("redux").UnknownAction>>[], "dynamicMiddleware/add", {
        instanceId: string;
    }, never>;
} & {
    <Middlewares extends import("redux").Middleware<any, {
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
    }, import("redux-thunk").ThunkDispatch<{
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
    }, undefined, import("redux").UnknownAction> & import("redux").Dispatch<import("redux").UnknownAction>>[]>(...middlewares: Middlewares): import("@reduxjs/toolkit").PayloadAction<Middlewares, "dynamicMiddleware/add", {
        instanceId: string;
    }, never>;
    withTypes<MiddlewareConfig extends import("@reduxjs/toolkit").MiddlewareApiConfig>(): {
        type: "dynamicMiddleware/add";
        match: (action: unknown) => action is import("@reduxjs/toolkit").PayloadAction<import("redux").Middleware<any, import("@reduxjs/toolkit").GetState<MiddlewareConfig>, import("@reduxjs/toolkit").GetDispatch<MiddlewareConfig>>[], "dynamicMiddleware/add", {
            instanceId: string;
        }, never>;
    } & {
        <Middlewares_1 extends import("redux").Middleware<any, import("@reduxjs/toolkit").GetState<MiddlewareConfig>, import("@reduxjs/toolkit").GetDispatch<MiddlewareConfig>>[]>(...middlewares: Middlewares_1): import("@reduxjs/toolkit").PayloadAction<Middlewares_1, "dynamicMiddleware/add", {
            instanceId: string;
        }, never>;
        withTypes<MiddlewareConfig extends import("@reduxjs/toolkit").MiddlewareApiConfig>(): {
            type: "dynamicMiddleware/add";
            match: (action: unknown) => action is import("@reduxjs/toolkit").PayloadAction<import("redux").Middleware<any, import("@reduxjs/toolkit").GetState<MiddlewareConfig>, import("@reduxjs/toolkit").GetDispatch<MiddlewareConfig>>[], "dynamicMiddleware/add", {
                instanceId: string;
            }, never>;
        } & any;
    };
};
export declare const createAppDispatchWithMiddlewareHook: import("@reduxjs/toolkit/react").CreateDispatchWithMiddlewareHook<{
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
}, import("redux-thunk").ThunkDispatch<{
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
