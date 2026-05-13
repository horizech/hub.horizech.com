export declare const addTagTypes: readonly ["profile_photos_videos", "profile_timeline", "profile_about"];
declare const ProfileApi: import("@reduxjs/toolkit/query").Api<import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "profile_photos_videos" | "profile_timeline" | "profile_about", never> & {
    getProfilePhotosVideos: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "profile_photos_videos" | "profile_timeline" | "profile_about", GetProfilePhotosVideosApiResponse, "apiService", unknown>;
    getProfileTimeline: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "profile_photos_videos" | "profile_timeline" | "profile_about", ProfileTimeline, "apiService", unknown>;
    getProfileAbout: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "profile_photos_videos" | "profile_timeline" | "profile_about", ProfileAbout, "apiService", unknown>;
}, "apiService", "profile_photos_videos" | "profile_timeline" | "profile_about", typeof import("@reduxjs/toolkit/query").coreModuleName | typeof import("@reduxjs/toolkit/dist/query/react").reactHooksModuleName>;
export default ProfileApi;
export type GetProfilePhotosVideosApiResponse = ProfilePhotosVideos[];
export type GetProfilePhotosVideosApiArg = void;
export type GetProfileTimelineApiResponse = ProfileTimeline;
export type GetProfileTimelineApiArg = void;
export type GetProfileAboutApiResponse = ProfileAbout;
export type GetProfileAboutApiArg = void;
export type ProfilePhotosVideos = {
    id?: string;
    name?: string;
    info?: string;
    media?: {
        type?: string;
        title?: string;
        preview?: string;
    }[];
};
export type Activity = {
    id?: string;
    user?: {
        name?: string;
        avatar?: string;
    };
    message?: string;
    time?: string;
};
export type Post = {
    id?: string;
    user?: {
        name?: string;
        avatar?: string;
    };
    message?: string;
    time?: string;
    type?: string;
    like?: number;
    share?: number;
    media?: {
        type?: string;
        preview?: string;
    };
    comments?: {
        id?: string;
        user?: {
            name?: string;
            avatar?: string;
        };
        time?: string;
        message?: string;
    }[];
    article?: {
        title?: string;
        subtitle?: string;
        excerpt?: string;
        media?: {
            type?: string;
            preview?: string;
        };
    };
};
export type ProfileTimeline = {
    activities?: Activity[];
    posts?: Post[];
};
export type ProfileAbout = {
    general?: {
        gender?: string;
        birthday?: string;
        locations?: string[];
        about?: string;
    };
    work?: {
        occupation?: string;
        skills?: string;
        jobs?: {
            company?: string;
            date?: string;
        }[];
    };
    contact?: {
        address?: string;
        tel?: string[];
        websites?: string[];
        emails?: string[];
    };
    groups?: {
        id?: string;
        name?: string;
        category?: string;
        members?: string;
    }[];
    friends?: {
        id?: string;
        name?: string;
        avatar?: string;
    }[];
};
export declare const useGetProfilePhotosVideosQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetProfilePhotosVideosApiResponse;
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
    currentData?: GetProfilePhotosVideosApiResponse;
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
    currentData?: GetProfilePhotosVideosApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetProfilePhotosVideosApiResponse;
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
    data: GetProfilePhotosVideosApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetProfilePhotosVideosApiResponse;
} | {
    data?: GetProfilePhotosVideosApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetProfilePhotosVideosApiResponse;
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
        currentData?: GetProfilePhotosVideosApiResponse;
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
        currentData?: GetProfilePhotosVideosApiResponse;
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
        currentData?: GetProfilePhotosVideosApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetProfilePhotosVideosApiResponse;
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
        data: GetProfilePhotosVideosApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetProfilePhotosVideosApiResponse;
    } | {
        data?: GetProfilePhotosVideosApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetProfilePhotosVideosApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "profile_photos_videos" | "profile_timeline" | "profile_about", GetProfilePhotosVideosApiResponse, "apiService", unknown>>;
}, useGetProfileTimelineQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: ProfileTimeline;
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
    currentData?: ProfileTimeline;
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
    currentData?: ProfileTimeline;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: ProfileTimeline;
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
    data: ProfileTimeline;
    fulfilledTimeStamp: number;
    currentData: ProfileTimeline;
} | {
    data?: ProfileTimeline;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ProfileTimeline;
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
        currentData?: ProfileTimeline;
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
        currentData?: ProfileTimeline;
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
        currentData?: ProfileTimeline;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: ProfileTimeline;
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
        data: ProfileTimeline;
        fulfilledTimeStamp: number;
        currentData: ProfileTimeline;
    } | {
        data?: ProfileTimeline;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ProfileTimeline;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "profile_photos_videos" | "profile_timeline" | "profile_about", ProfileTimeline, "apiService", unknown>>;
}, useGetProfileAboutQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: ProfileAbout;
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
    currentData?: ProfileAbout;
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
    currentData?: ProfileAbout;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: ProfileAbout;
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
    data: ProfileAbout;
    fulfilledTimeStamp: number;
    currentData: ProfileAbout;
} | {
    data?: ProfileAbout;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ProfileAbout;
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
        currentData?: ProfileAbout;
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
        currentData?: ProfileAbout;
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
        currentData?: ProfileAbout;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: ProfileAbout;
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
        data: ProfileAbout;
        fulfilledTimeStamp: number;
        currentData: ProfileAbout;
    } | {
        data?: ProfileAbout;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ProfileAbout;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "profile_photos_videos" | "profile_timeline" | "profile_about", ProfileAbout, "apiService", unknown>>;
};
