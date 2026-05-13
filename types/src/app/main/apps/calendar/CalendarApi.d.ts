import { Dictionary } from "@fullcalendar/core/internal";
export declare const addTagTypes: readonly ["calendar_events", "calendar_event", "calendar_labels", "calendar_label"];
declare const CalendarApi: import("@reduxjs/toolkit/query").Api<import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", never> & {
    getCalendarEvents: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", GetCalendarEventsApiResponse, "apiService", unknown>;
    createCalendarEvent: import("@reduxjs/toolkit/query").MutationDefinition<CreateCalendarEventApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Event, "apiService", unknown>;
    updateCalendarEvent: import("@reduxjs/toolkit/query").MutationDefinition<Event, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Event, "apiService", unknown>;
    deleteCalendarEvent: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", unknown, "apiService", unknown>;
    getCalendarLabels: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", GetCalendarLabelsApiResponse, "apiService", unknown>;
    createCalendarLabel: import("@reduxjs/toolkit/query").MutationDefinition<Label, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Label, "apiService", unknown>;
    updateCalendarLabel: import("@reduxjs/toolkit/query").MutationDefinition<Label, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Label, "apiService", unknown>;
    deleteCalendarLabel: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", unknown, "apiService", unknown>;
}, "apiService", "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", typeof import("@reduxjs/toolkit/query").coreModuleName | typeof import("@reduxjs/toolkit/dist/query/react").reactHooksModuleName>;
export type GetCalendarEventsApiResponse = Event[];
export type GetCalendarEventsApiArg = void;
export type CreateCalendarEventApiResponse = Event;
export type CreateCalendarEventApiArg = {
    Event: Event;
};
export type UpdateCalendarEventApiResponse = Event;
export type UpdateCalendarEventApiArg = Event;
export type DeleteCalendarEventApiResponse = unknown;
export type DeleteCalendarEventApiArg = string;
export type GetCalendarLabelsApiResponse = Label[];
export type GetCalendarLabelsApiArg = void;
export type CreateCalendarLabelApiResponse = Label;
export type CreateCalendarLabelApiArg = Label;
export type UpdateCalendarLabelApiResponse = Label;
export type UpdateCalendarLabelApiArg = Label;
export type DeleteCalendarLabelApiResponse = unknown;
export type DeleteCalendarLabelApiArg = string;
export type Event = {
    id: string;
    title: string;
    allDay: boolean;
    start: string;
    end: string;
    extendedProps?: Dictionary;
};
export type Label = {
    id: string;
    title: string;
    color: string;
};
export declare const useGetCalendarEventsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetCalendarEventsApiResponse;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetCalendarEventsApiResponse;
    isUninitialized: false;
    isSuccess: false;
    isError: false;
    isLoading: true;
    isFetching: boolean;
    data: undefined;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetCalendarEventsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetCalendarEventsApiResponse;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: GetCalendarEventsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetCalendarEventsApiResponse;
} | {
    data?: GetCalendarEventsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetCalendarEventsApiResponse;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: void | typeof import("@reduxjs/toolkit/query").skipToken, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
    skip?: boolean;
    refetchOnMountOrArgChange?: number | boolean;
} & {
    skip?: boolean;
    selectFromResult?: (state: ({
        error?: undefined;
        data?: undefined;
        isLoading: false;
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        fulfilledTimeStamp?: undefined;
        originalArgs?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        currentData?: GetCalendarEventsApiResponse;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetCalendarEventsApiResponse;
        isUninitialized: false;
        isSuccess: false;
        isError: false;
        isLoading: true;
        isFetching: boolean;
        data: undefined;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetCalendarEventsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetCalendarEventsApiResponse;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: GetCalendarEventsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetCalendarEventsApiResponse;
    } | {
        data?: GetCalendarEventsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetCalendarEventsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", GetCalendarEventsApiResponse, "apiService", unknown>>;
}, useCreateCalendarEventMutation: <R extends Record<string, any> = ({
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    data?: undefined;
    error?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    fulfilledTimeStamp?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    isUninitialized: true;
    isLoading: false;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
} & Omit<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp">> & {
    error: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    isUninitialized: false;
    isLoading: false;
    isSuccess: true;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
} & {
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
} & {
    data?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    isUninitialized: false;
    isLoading: true;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
} & Omit<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error">> & {
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    isUninitialized: false;
    isLoading: false;
    isSuccess: false;
    isError: true;
})>(options?: {
    selectFromResult?: (state: ({
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        data?: undefined;
        error?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        fulfilledTimeStamp?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        isUninitialized: true;
        isLoading: false;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    } & Omit<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp">> & {
        error: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    } & {
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        data?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    } & Omit<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error">> & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => R;
    fixedCacheKey?: string;
}) => readonly [(arg: CreateCalendarEventApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateCalendarEventApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Event, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateCalendarEventApiArg;
    reset: () => void;
}], useUpdateCalendarEventMutation: <R extends Record<string, any> = ({
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    data?: undefined;
    error?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    fulfilledTimeStamp?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    isUninitialized: true;
    isLoading: false;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
} & Omit<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp">> & {
    error: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    isUninitialized: false;
    isLoading: false;
    isSuccess: true;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
} & {
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
} & {
    data?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    isUninitialized: false;
    isLoading: true;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
} & Omit<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Event;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error">> & {
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    isUninitialized: false;
    isLoading: false;
    isSuccess: false;
    isError: true;
})>(options?: {
    selectFromResult?: (state: ({
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        data?: undefined;
        error?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        fulfilledTimeStamp?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        isUninitialized: true;
        isLoading: false;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    } & Omit<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp">> & {
        error: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    } & {
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        data?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    } & Omit<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Event;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error">> & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => R;
    fixedCacheKey?: string;
}) => readonly [(arg: Event) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<Event, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Event, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: Event;
    reset: () => void;
}], useDeleteCalendarEventMutation: <R extends Record<string, any> = ({
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    data?: undefined;
    error?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    fulfilledTimeStamp?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    isUninitialized: true;
    isLoading: false;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
} & Omit<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp">> & {
    error: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    isUninitialized: false;
    isLoading: false;
    isSuccess: true;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
} & {
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
} & {
    data?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    isUninitialized: false;
    isLoading: true;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
} & Omit<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error">> & {
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    isUninitialized: false;
    isLoading: false;
    isSuccess: false;
    isError: true;
})>(options?: {
    selectFromResult?: (state: ({
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        data?: undefined;
        error?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        fulfilledTimeStamp?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        isUninitialized: true;
        isLoading: false;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    } & Omit<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp">> & {
        error: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    } & {
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        data?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    } & Omit<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error">> & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => R;
    fixedCacheKey?: string;
}) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: string;
    reset: () => void;
}], useGetCalendarLabelsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetCalendarLabelsApiResponse;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetCalendarLabelsApiResponse;
    isUninitialized: false;
    isSuccess: false;
    isError: false;
    isLoading: true;
    isFetching: boolean;
    data: undefined;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetCalendarLabelsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetCalendarLabelsApiResponse;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: GetCalendarLabelsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetCalendarLabelsApiResponse;
} | {
    data?: GetCalendarLabelsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetCalendarLabelsApiResponse;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: void | typeof import("@reduxjs/toolkit/query").skipToken, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
    skip?: boolean;
    refetchOnMountOrArgChange?: number | boolean;
} & {
    skip?: boolean;
    selectFromResult?: (state: ({
        error?: undefined;
        data?: undefined;
        isLoading: false;
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        fulfilledTimeStamp?: undefined;
        originalArgs?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        currentData?: GetCalendarLabelsApiResponse;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetCalendarLabelsApiResponse;
        isUninitialized: false;
        isSuccess: false;
        isError: false;
        isLoading: true;
        isFetching: boolean;
        data: undefined;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetCalendarLabelsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetCalendarLabelsApiResponse;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: GetCalendarLabelsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetCalendarLabelsApiResponse;
    } | {
        data?: GetCalendarLabelsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetCalendarLabelsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", GetCalendarLabelsApiResponse, "apiService", unknown>>;
}, useCreateCalendarLabelMutation: <R extends Record<string, any> = ({
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    data?: undefined;
    error?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    fulfilledTimeStamp?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    isUninitialized: true;
    isLoading: false;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
} & Omit<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp">> & {
    error: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    isUninitialized: false;
    isLoading: false;
    isSuccess: true;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
} & {
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
} & {
    data?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    isUninitialized: false;
    isLoading: true;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
} & Omit<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error">> & {
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    isUninitialized: false;
    isLoading: false;
    isSuccess: false;
    isError: true;
})>(options?: {
    selectFromResult?: (state: ({
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        data?: undefined;
        error?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        fulfilledTimeStamp?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        isUninitialized: true;
        isLoading: false;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    } & Omit<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp">> & {
        error: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    } & {
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        data?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    } & Omit<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error">> & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => R;
    fixedCacheKey?: string;
}) => readonly [(arg: Label) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<Label, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Label, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: Label;
    reset: () => void;
}], useUpdateCalendarLabelMutation: <R extends Record<string, any> = ({
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    data?: undefined;
    error?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    fulfilledTimeStamp?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    isUninitialized: true;
    isLoading: false;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
} & Omit<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp">> & {
    error: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    isUninitialized: false;
    isLoading: false;
    isSuccess: true;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
} & {
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
} & {
    data?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    isUninitialized: false;
    isLoading: true;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
} & Omit<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Label;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error">> & {
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    isUninitialized: false;
    isLoading: false;
    isSuccess: false;
    isError: true;
})>(options?: {
    selectFromResult?: (state: ({
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        data?: undefined;
        error?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        fulfilledTimeStamp?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        isUninitialized: true;
        isLoading: false;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    } & Omit<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp">> & {
        error: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    } & {
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        data?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    } & Omit<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Label;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error">> & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => R;
    fixedCacheKey?: string;
}) => readonly [(arg: Label) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<Label, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", Label, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: Label;
    reset: () => void;
}], useDeleteCalendarLabelMutation: <R extends Record<string, any> = ({
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    data?: undefined;
    error?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    fulfilledTimeStamp?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    isUninitialized: true;
    isLoading: false;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
} & Omit<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp">> & {
    error: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    isUninitialized: false;
    isLoading: false;
    isSuccess: true;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
} & {
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
} & {
    data?: undefined;
} & {
    status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    isUninitialized: false;
    isLoading: true;
    isSuccess: false;
    isError: false;
}) | ({
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
} & Omit<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: unknown;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error">> & {
    status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    isUninitialized: false;
    isLoading: false;
    isSuccess: false;
    isError: true;
})>(options?: {
    selectFromResult?: (state: ({
        requestId?: undefined;
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        data?: undefined;
        error?: undefined;
        endpointName?: string;
        startedTimeStamp?: undefined;
        fulfilledTimeStamp?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        isUninitialized: true;
        isLoading: false;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
    } & Omit<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp">> & {
        error: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
    } & {
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        data?: undefined;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
    } & Omit<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: unknown;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error">> & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => R;
    fixedCacheKey?: string;
}) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "calendar_events" | "calendar_event" | "calendar_labels" | "calendar_label", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: string;
    reset: () => void;
}];
export default CalendarApi;
export type CalendarApiType = {
    [CalendarApi.reducerPath]: ReturnType<typeof CalendarApi.reducer>;
};
export declare const selectFilteredEvents: (events: Event[]) => ((state: {
    calendarApp?: {
        selectedLabels: string[];
        eventDialog: import("./calendarAppSlice").EventDialogType;
    };
}) => Event[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string[]) => Event[];
    memoizedResultFunc: ((resultFuncArgs_0: string[]) => Event[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => Event[];
    dependencies: [((state: {
        calendarApp?: {
            selectedLabels: string[];
            eventDialog: import("./calendarAppSlice").EventDialogType;
        };
    }) => string[]) & {
        unwrapped: (state: {
            selectedLabels: string[];
            eventDialog: import("./calendarAppSlice").EventDialogType;
        }) => string[];
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import("reselect").weakMapMemoize;
    argsMemoize: typeof import("reselect").weakMapMemoize;
};
