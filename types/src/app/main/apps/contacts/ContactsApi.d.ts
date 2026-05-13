export declare const addTagTypes: readonly ["contacts_item", "contacts", "contacts_tag", "contacts_tags", "countries"];
declare const ContactsApi: import("@reduxjs/toolkit/query").Api<import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", never> & {
    getContactsList: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", GetContactsListApiResponse, "apiService", unknown>;
    createContactsItem: import("@reduxjs/toolkit/query").MutationDefinition<CreateContactsItemApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Contact, "apiService", unknown>;
    getContactsItem: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Contact, "apiService", unknown>;
    updateContactsItem: import("@reduxjs/toolkit/query").MutationDefinition<Contact, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Contact, "apiService", unknown>;
    deleteContactsItem: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", unknown, "apiService", unknown>;
    getContactsTag: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Tag, "apiService", unknown>;
    updateContactsTag: import("@reduxjs/toolkit/query").MutationDefinition<Tag, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Tag, "apiService", unknown>;
    deleteContactsTag: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", unknown, "apiService", unknown>;
    getContactsTags: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", GetContactTagsApiResponse, "apiService", unknown>;
    getContactsCountries: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", GetContactsCountriesApiResponse, "apiService", unknown>;
    createContactsTag: import("@reduxjs/toolkit/query").MutationDefinition<CreateContactsTagApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Tag, "apiService", unknown>;
}, "apiService", "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", typeof import("@reduxjs/toolkit/query").coreModuleName | typeof import("@reduxjs/toolkit/dist/query/react").reactHooksModuleName>;
export default ContactsApi;
export type GetContactsItemApiResponse = Contact;
export type GetContactsItemApiArg = string;
export type UpdateContactsItemApiResponse = 
/** status 200 Contact Updated */ Contact;
export type UpdateContactsItemApiArg = Contact;
export type DeleteContactsItemApiResponse = unknown;
export type DeleteContactsItemApiArg = string;
export type GetContactsListApiResponse = Contact[];
export type GetContactsListApiArg = void;
export type CreateContactsItemApiResponse = Contact;
export type CreateContactsItemApiArg = {
    contact: Contact;
};
export type GetContactsTagApiResponse = Tag;
export type GetContactsTagApiArg = string;
export type GetContactsCountriesApiResponse = Country[];
export type GetContactsCountriesApiArg = void;
export type UpdateContactsTagApiResponse = Tag;
export type UpdateContactsTagApiArg = Tag;
export type DeleteContactsTagApiResponse = unknown;
export type DeleteContactsTagApiArg = string;
export type GetContactTagsApiResponse = Tag[];
export type GetContactTagsApiArg = void;
export type CreateContactsTagApiResponse = Tag;
export type CreateContactsTagApiArg = {
    tag: Tag;
};
export type ContactPhoneNumber = {
    country: string;
    phoneNumber: string;
    label?: string;
};
export type ContactEmail = {
    email: string;
    label?: string;
};
export type Contact = {
    id: string;
    avatar?: string;
    background?: string;
    name: string;
    emails?: ContactEmail[];
    phoneNumbers?: ContactPhoneNumber[];
    title?: string;
    company?: string;
    birthday?: string;
    address?: string;
    notes?: string;
    tags?: string[];
};
export type Tag = {
    id: string;
    title: string;
};
export type Country = {
    id?: string;
    title?: string;
    iso?: string;
    code?: string;
    flagImagePos?: string;
};
export type GroupedContacts = {
    group: string;
    children?: Contact[];
};
export type AccumulatorType = {
    [key: string]: GroupedContacts;
};
export declare const useGetContactsItemQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: Contact;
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
    currentData?: Contact;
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
    currentData?: Contact;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: Contact;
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
    data: Contact;
    fulfilledTimeStamp: number;
    currentData: Contact;
} | {
    data?: Contact;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: Contact;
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
        currentData?: Contact;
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
        currentData?: Contact;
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
        currentData?: Contact;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: Contact;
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
        data: Contact;
        fulfilledTimeStamp: number;
        currentData: Contact;
    } | {
        data?: Contact;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: Contact;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Contact, "apiService", unknown>>;
}, useUpdateContactsItemMutation: <R extends Record<string, any> = ({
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
    data?: Contact;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Contact;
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
    data?: Contact;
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
    data?: Contact;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Contact;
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
        data?: Contact;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Contact;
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
        data?: Contact;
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
        data?: Contact;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Contact;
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
}) => readonly [(arg: Contact) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<Contact, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Contact, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: Contact;
    reset: () => void;
}], useDeleteContactsItemMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: string;
    reset: () => void;
}], useGetContactsListQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetContactsListApiResponse;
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
    currentData?: GetContactsListApiResponse;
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
    currentData?: GetContactsListApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetContactsListApiResponse;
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
    data: GetContactsListApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetContactsListApiResponse;
} | {
    data?: GetContactsListApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetContactsListApiResponse;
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
        currentData?: GetContactsListApiResponse;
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
        currentData?: GetContactsListApiResponse;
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
        currentData?: GetContactsListApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetContactsListApiResponse;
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
        data: GetContactsListApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetContactsListApiResponse;
    } | {
        data?: GetContactsListApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetContactsListApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", GetContactsListApiResponse, "apiService", unknown>>;
}, useCreateContactsItemMutation: <R extends Record<string, any> = ({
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
    data?: Contact;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Contact;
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
    data?: Contact;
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
    data?: Contact;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Contact;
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
        data?: Contact;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Contact;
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
        data?: Contact;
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
        data?: Contact;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Contact;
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
}) => readonly [(arg: CreateContactsItemApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateContactsItemApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Contact, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateContactsItemApiArg;
    reset: () => void;
}], useGetContactsTagQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: Tag;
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
    currentData?: Tag;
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
    currentData?: Tag;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: Tag;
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
    data: Tag;
    fulfilledTimeStamp: number;
    currentData: Tag;
} | {
    data?: Tag;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: Tag;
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
        currentData?: Tag;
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
        currentData?: Tag;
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
        currentData?: Tag;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: Tag;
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
        data: Tag;
        fulfilledTimeStamp: number;
        currentData: Tag;
    } | {
        data?: Tag;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: Tag;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Tag, "apiService", unknown>>;
}, useGetContactsCountriesQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetContactsCountriesApiResponse;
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
    currentData?: GetContactsCountriesApiResponse;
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
    currentData?: GetContactsCountriesApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetContactsCountriesApiResponse;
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
    data: GetContactsCountriesApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetContactsCountriesApiResponse;
} | {
    data?: GetContactsCountriesApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetContactsCountriesApiResponse;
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
        currentData?: GetContactsCountriesApiResponse;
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
        currentData?: GetContactsCountriesApiResponse;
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
        currentData?: GetContactsCountriesApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetContactsCountriesApiResponse;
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
        data: GetContactsCountriesApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetContactsCountriesApiResponse;
    } | {
        data?: GetContactsCountriesApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetContactsCountriesApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", GetContactsCountriesApiResponse, "apiService", unknown>>;
}, useUpdateContactsTagMutation: <R extends Record<string, any> = ({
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
    data?: Tag;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Tag;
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
    data?: Tag;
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
    data?: Tag;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Tag;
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
        data?: Tag;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Tag;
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
        data?: Tag;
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
        data?: Tag;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Tag;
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
}) => readonly [(arg: Tag) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<Tag, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Tag, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: Tag;
    reset: () => void;
}], useDeleteContactsTagMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: string;
    reset: () => void;
}], useGetContactsTagsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetContactTagsApiResponse;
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
    currentData?: GetContactTagsApiResponse;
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
    currentData?: GetContactTagsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetContactTagsApiResponse;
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
    data: GetContactTagsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetContactTagsApiResponse;
} | {
    data?: GetContactTagsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetContactTagsApiResponse;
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
        currentData?: GetContactTagsApiResponse;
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
        currentData?: GetContactTagsApiResponse;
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
        currentData?: GetContactTagsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetContactTagsApiResponse;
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
        data: GetContactTagsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetContactTagsApiResponse;
    } | {
        data?: GetContactTagsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetContactTagsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", GetContactTagsApiResponse, "apiService", unknown>>;
}, useCreateContactsTagMutation: <R extends Record<string, any> = ({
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
    data?: Tag;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "data" | "fulfilledTimeStamp"> & Required<Pick<{
    requestId: string;
    data?: Tag;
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
    data?: Tag;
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
    data?: Tag;
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    endpointName: string;
    startedTimeStamp: number;
    fulfilledTimeStamp?: number;
}, "error"> & Required<Pick<{
    requestId: string;
    data?: Tag;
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
        data?: Tag;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "data" | "fulfilledTimeStamp"> & Required<Pick<{
        requestId: string;
        data?: Tag;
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
        data?: Tag;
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
        data?: Tag;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    }, "error"> & Required<Pick<{
        requestId: string;
        data?: Tag;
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
}) => readonly [(arg: CreateContactsTagApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateContactsTagApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "contacts_item" | "contacts" | "contacts_tag" | "contacts_tags" | "countries", Tag, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateContactsTagApiArg;
    reset: () => void;
}];
export type ContactsApiType = {
    [ContactsApi.reducerPath]: ReturnType<typeof ContactsApi.reducer>;
};
/**
 * Select filtered contacts
 */
export declare const selectFilteredContactList: (contacts: Contact[]) => ((state: {
    contactsApp?: {
        searchText: string;
    };
}) => Contact[]) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: string) => Contact[];
    memoizedResultFunc: ((resultFuncArgs_0: string) => Contact[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => Contact[];
    dependencies: [((state: {
        contactsApp?: {
            searchText: string;
        };
    }) => string) & {
        unwrapped: (state: {
            searchText: string;
        }) => string;
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import("reselect").weakMapMemoize;
    argsMemoize: typeof import("reselect").weakMapMemoize;
};
/**
 * Select grouped contacts
 */
export declare const selectGroupedFilteredContacts: (contacts: Contact[]) => ((state: {
    contactsApp?: {
        searchText: string;
    };
}) => any[] | {
    [key: string]: GroupedContacts;
}) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: Contact[]) => any[] | {
        [key: string]: GroupedContacts;
    };
    memoizedResultFunc: ((resultFuncArgs_0: Contact[]) => any[] | {
        [key: string]: GroupedContacts;
    }) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => any[] | {
        [key: string]: GroupedContacts;
    };
    dependencies: [((state: {
        contactsApp?: {
            searchText: string;
        };
    }) => Contact[]) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    } & {
        resultFunc: (resultFuncArgs_0: string) => Contact[];
        memoizedResultFunc: ((resultFuncArgs_0: string) => Contact[]) & {
            clearCache: () => void;
            resultsCount: () => number;
            resetResultsCount: () => void;
        };
        lastResult: () => Contact[];
        dependencies: [((state: {
            contactsApp?: {
                searchText: string;
            };
        }) => string) & {
            unwrapped: (state: {
                searchText: string;
            }) => string;
        }];
        recomputations: () => number;
        resetRecomputations: () => void;
        dependencyRecomputations: () => number;
        resetDependencyRecomputations: () => void;
    } & {
        memoize: typeof import("reselect").weakMapMemoize;
        argsMemoize: typeof import("reselect").weakMapMemoize;
    }];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import("reselect").weakMapMemoize;
    argsMemoize: typeof import("reselect").weakMapMemoize;
};
