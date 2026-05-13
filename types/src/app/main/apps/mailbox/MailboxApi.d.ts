import { LabelColorsType } from './mail/labelColors';
export declare const addTagTypes: readonly ["mailbox_mail", "mailbox_mails", "mailbox_filters", "mailbox_labels", "mailbox_label", "mailbox_folders"];
declare const MailboxApi: import("@reduxjs/toolkit/query").Api<import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", never> & {
    getMailboxMails: import("@reduxjs/toolkit/query").QueryDefinition<RouteParams, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxMailsApiResponse, "apiService", unknown>;
    getMailboxMail: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", MailboxMail, "apiService", unknown>;
    applyMailboxMailAction: import("@reduxjs/toolkit/query").MutationDefinition<ApplyMailboxMailActionApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", unknown, "apiService", unknown>;
    createMailboxMail: import("@reduxjs/toolkit/query").MutationDefinition<CreateMailboxMailApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", unknown, "apiService", unknown>;
    getMailboxMailsByLabel: import("@reduxjs/toolkit/query").QueryDefinition<GetMailboxMailsByLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxMailsByLabelApiResponse, "apiService", unknown>;
    getMailboxMailsByFilter: import("@reduxjs/toolkit/query").QueryDefinition<GetMailboxMailsByFilterApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxMailsByFilterApiResponse, "apiService", unknown>;
    getMailboxFilters: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxFiltersApiResponse, "apiService", unknown>;
    getMailboxLabels: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxLabelsApiResponse, "apiService", unknown>;
    updateMailboxLabel: import("@reduxjs/toolkit/query").MutationDefinition<UpdateMailboxLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", MailboxLabel, "apiService", unknown>;
    getMailboxFolders: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxFoldersApiResponse, "apiService", unknown>;
}, "apiService", "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", typeof import("@reduxjs/toolkit/query").coreModuleName | typeof import("@reduxjs/toolkit/dist/query/react").reactHooksModuleName>;
export default MailboxApi;
export type RouteParams = {
    folderHandle?: string;
    labelHandle?: string;
    filterHandle?: string;
    mailId?: string;
};
export type GetMailboxMailsApiResponse = MailboxMail[];
export type GetMailboxMailsApiArg = RouteParams;
export type ApplyMailboxMailActionApiResponse = unknown;
export type ApplyMailboxMailActionApiArg = {
    type: MailboxAction;
    ids: string[];
    value: boolean | string | string[];
};
export type CreateMailboxMailApiResponse = unknown;
export type CreateMailboxMailApiArg = {
    /** folder slug */
    folderSlug: string;
    mail: MailboxMail;
};
export type GetMailboxMailsByLabelApiResponse = MailboxMail[];
export type GetMailboxMailsByLabelApiArg = {
    /** label slug */
    labelSlug: string;
};
export type GetMailboxMailApiResponse = MailboxMail;
export type GetMailboxMailApiArg = string;
export type GetMailboxMailsByFilterApiResponse = MailboxMail[];
export type GetMailboxMailsByFilterApiArg = {
    /** filter slug */
    filterSlug: string;
};
export type GetMailboxFiltersApiResponse = MailboxFilter[];
export type GetMailboxFiltersApiArg = void;
export type GetMailboxLabelsApiResponse = MailboxLabel[];
export type GetMailboxLabelsApiArg = void;
export type UpdateMailboxLabelApiResponse = MailboxLabel;
export type UpdateMailboxLabelApiArg = {
    /** label slug */
    labelSlug: string;
    label: MailboxLabel;
};
export type GetMailboxFoldersApiResponse = MailboxFolder[];
export type GetMailboxFoldersApiArg = void;
export type MailboxMailAttachment = {
    type: string;
    name: string;
    size: number;
    preview: string;
    downloadUrl: string;
};
export type MailboxMail = {
    id: string;
    type: string;
    from: {
        avatar: string;
        contact: string;
        email: string;
    };
    to: string;
    cc?: string[];
    bcc?: string[];
    date: string;
    subject: string;
    content: string;
    attachments: MailboxMailAttachment[];
    starred: boolean;
    important: boolean;
    unread: boolean;
    folder: string;
    labels: string[];
};
export type MailboxFilter = {
    id: string;
    title: string;
    slug: string;
    icon: string;
};
export type MailboxLabel = {
    id?: string;
    title?: string;
    slug?: string;
    color?: LabelColorsType;
};
export type MailboxFolder = {
    id: string;
    title: string;
    slug: string;
    icon: string;
};
export type MailboxAction = 'important' | 'starred' | 'unread' | 'folder' | 'labels' | 'label' | 'sent' | 'drafts' | 'trash' | 'spam' | 'all';
export declare const useGetMailboxMailsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetMailboxMailsApiResponse;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: RouteParams;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsApiResponse;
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
    originalArgs?: RouteParams;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetMailboxMailsApiResponse;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: RouteParams;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: GetMailboxMailsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetMailboxMailsApiResponse;
} | {
    data?: GetMailboxMailsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: RouteParams;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsApiResponse;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: typeof import("@reduxjs/toolkit/query").skipToken | RouteParams, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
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
        currentData?: GetMailboxMailsApiResponse;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: RouteParams;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsApiResponse;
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
        originalArgs?: RouteParams;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetMailboxMailsApiResponse;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: RouteParams;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: GetMailboxMailsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetMailboxMailsApiResponse;
    } | {
        data?: GetMailboxMailsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: RouteParams;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<RouteParams, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxMailsApiResponse, "apiService", unknown>>;
}, useApplyMailboxMailActionMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: ApplyMailboxMailActionApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<ApplyMailboxMailActionApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: ApplyMailboxMailActionApiArg;
    reset: () => void;
}], useCreateMailboxMailMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: CreateMailboxMailApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateMailboxMailApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateMailboxMailApiArg;
    reset: () => void;
}], useGetMailboxMailsByLabelQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetMailboxMailsByLabelApiResponse;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetMailboxMailsByLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsByLabelApiResponse;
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
    originalArgs?: GetMailboxMailsByLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsByLabelApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetMailboxMailsByLabelApiResponse;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: GetMailboxMailsByLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: GetMailboxMailsByLabelApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetMailboxMailsByLabelApiResponse;
} | {
    data?: GetMailboxMailsByLabelApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetMailboxMailsByLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsByLabelApiResponse;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: typeof import("@reduxjs/toolkit/query").skipToken | GetMailboxMailsByLabelApiArg, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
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
        currentData?: GetMailboxMailsByLabelApiResponse;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetMailboxMailsByLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsByLabelApiResponse;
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
        originalArgs?: GetMailboxMailsByLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsByLabelApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetMailboxMailsByLabelApiResponse;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: GetMailboxMailsByLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: GetMailboxMailsByLabelApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetMailboxMailsByLabelApiResponse;
    } | {
        data?: GetMailboxMailsByLabelApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetMailboxMailsByLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsByLabelApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<GetMailboxMailsByLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxMailsByLabelApiResponse, "apiService", unknown>>;
}, useGetMailboxMailsByFilterQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetMailboxMailsByFilterApiResponse;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetMailboxMailsByFilterApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsByFilterApiResponse;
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
    originalArgs?: GetMailboxMailsByFilterApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsByFilterApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetMailboxMailsByFilterApiResponse;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: GetMailboxMailsByFilterApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: GetMailboxMailsByFilterApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetMailboxMailsByFilterApiResponse;
} | {
    data?: GetMailboxMailsByFilterApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetMailboxMailsByFilterApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxMailsByFilterApiResponse;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: typeof import("@reduxjs/toolkit/query").skipToken | GetMailboxMailsByFilterApiArg, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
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
        currentData?: GetMailboxMailsByFilterApiResponse;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetMailboxMailsByFilterApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsByFilterApiResponse;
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
        originalArgs?: GetMailboxMailsByFilterApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsByFilterApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetMailboxMailsByFilterApiResponse;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: GetMailboxMailsByFilterApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: GetMailboxMailsByFilterApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetMailboxMailsByFilterApiResponse;
    } | {
        data?: GetMailboxMailsByFilterApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetMailboxMailsByFilterApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxMailsByFilterApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<GetMailboxMailsByFilterApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxMailsByFilterApiResponse, "apiService", unknown>>;
}, useGetMailboxFiltersQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetMailboxFiltersApiResponse;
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
    currentData?: GetMailboxFiltersApiResponse;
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
    currentData?: GetMailboxFiltersApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetMailboxFiltersApiResponse;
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
    data: GetMailboxFiltersApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetMailboxFiltersApiResponse;
} | {
    data?: GetMailboxFiltersApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxFiltersApiResponse;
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
        currentData?: GetMailboxFiltersApiResponse;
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
        currentData?: GetMailboxFiltersApiResponse;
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
        currentData?: GetMailboxFiltersApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetMailboxFiltersApiResponse;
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
        data: GetMailboxFiltersApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetMailboxFiltersApiResponse;
    } | {
        data?: GetMailboxFiltersApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxFiltersApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxFiltersApiResponse, "apiService", unknown>>;
}, useGetMailboxLabelsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetMailboxLabelsApiResponse;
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
    currentData?: GetMailboxLabelsApiResponse;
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
    currentData?: GetMailboxLabelsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetMailboxLabelsApiResponse;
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
    data: GetMailboxLabelsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetMailboxLabelsApiResponse;
} | {
    data?: GetMailboxLabelsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxLabelsApiResponse;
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
        currentData?: GetMailboxLabelsApiResponse;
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
        currentData?: GetMailboxLabelsApiResponse;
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
        currentData?: GetMailboxLabelsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetMailboxLabelsApiResponse;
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
        data: GetMailboxLabelsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetMailboxLabelsApiResponse;
    } | {
        data?: GetMailboxLabelsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxLabelsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxLabelsApiResponse, "apiService", unknown>>;
}, useUpdateMailboxLabelMutation: <R extends Record<string, any> = ({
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
    data?: MailboxLabel;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: MailboxLabel;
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
    data?: MailboxLabel;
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
    data?: MailboxLabel;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: MailboxLabel;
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
        data?: MailboxLabel;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: MailboxLabel;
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
        data?: MailboxLabel;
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
        data?: MailboxLabel;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: MailboxLabel;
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
}) => readonly [(arg: UpdateMailboxLabelApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateMailboxLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", MailboxLabel, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: UpdateMailboxLabelApiArg;
    reset: () => void;
}], useGetMailboxFoldersQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetMailboxFoldersApiResponse;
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
    currentData?: GetMailboxFoldersApiResponse;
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
    currentData?: GetMailboxFoldersApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetMailboxFoldersApiResponse;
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
    data: GetMailboxFoldersApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetMailboxFoldersApiResponse;
} | {
    data?: GetMailboxFoldersApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetMailboxFoldersApiResponse;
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
        currentData?: GetMailboxFoldersApiResponse;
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
        currentData?: GetMailboxFoldersApiResponse;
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
        currentData?: GetMailboxFoldersApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetMailboxFoldersApiResponse;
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
        data: GetMailboxFoldersApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetMailboxFoldersApiResponse;
    } | {
        data?: GetMailboxFoldersApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetMailboxFoldersApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", GetMailboxFoldersApiResponse, "apiService", unknown>>;
}, useGetMailboxMailQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: MailboxMail;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: MailboxMail;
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
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: MailboxMail;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: MailboxMail;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: MailboxMail;
    fulfilledTimeStamp: number;
    currentData: MailboxMail;
} | {
    data?: MailboxMail;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: MailboxMail;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: string | typeof import("@reduxjs/toolkit/query").skipToken, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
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
        currentData?: MailboxMail;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: MailboxMail;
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
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: MailboxMail;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: MailboxMail;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: MailboxMail;
        fulfilledTimeStamp: number;
        currentData: MailboxMail;
    } | {
        data?: MailboxMail;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: MailboxMail;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "mailbox_mail" | "mailbox_mails" | "mailbox_filters" | "mailbox_labels" | "mailbox_label" | "mailbox_folders", MailboxMail, "apiService", unknown>>;
};
export type MailboxApiType = {
    [MailboxApi.reducerPath]: ReturnType<typeof MailboxApi.reducer>;
};
