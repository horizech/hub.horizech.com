import { DropResult } from "react-beautiful-dnd";
import { PartialDeep } from "type-fest";
export declare const addTagTypes: readonly ["scrumboard_members", "scrumboard_board_lists", "scrumboard_member", "scrumboard_board_list", "scrumboard_board_labels", "scrumboard_board_label", "scrumboard_board_cards", "scrumboard_board_card", "scrumboard_boards", "scrumboard_board"];
declare const ScrumboardApi: import("@reduxjs/toolkit/query").Api<import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", never> & {
    getScrumboardMembers: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardMembersApiResponse, "apiService", unknown>;
    createScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<ScrumboardMember, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardMember: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardMember, "apiService", unknown>;
    updateScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardMember, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardLists: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardListsApiResponse, "apiService", unknown>;
    createScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardList: import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardList, "apiService", unknown>;
    updateScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardLabels: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardLabelsApiResponse, "apiService", unknown>;
    createScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardLabel: import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardLabel, "apiService", unknown>;
    updateScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardCards: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardCardListApiResponse, "apiService", unknown>;
    createScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    updateScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoards: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardsApiResponse, "apiService", unknown>;
    createScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoard: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardBoard, "apiService", unknown>;
    updateScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    updateScrumboardBoardListOrder: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    updateScrumboardBoardCardOrder: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
}, "apiService", "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", typeof import("@reduxjs/toolkit/query").coreModuleName | typeof import("@reduxjs/toolkit/dist/query/react").reactHooksModuleName>;
export default ScrumboardApi;
export type ScrumboardApiType = {
    [ScrumboardApi.reducerPath]: ReturnType<typeof ScrumboardApi.reducer>;
};
export type GetScrumboardMembersApiResponse = 
/** status 200 OK */ ScrumboardMember[];
export type GetScrumboardMembersApiArg = void;
export type CreateScrumboardMemberApiResponse = unknown;
export type CreateScrumboardMemberApiArg = ScrumboardMember;
export type GetScrumboardBoardListsApiResponse = 
/** status 200 OK */ ScrumboardList[];
export type GetScrumboardBoardListsApiArg = string /** board id */;
export type CreateScrumboardBoardListApiResponse = unknown;
export type CreateScrumboardBoardListApiArg = {
    boardId: string;
    list: PartialDeep<ScrumboardList>;
};
export type GetScrumboardMemberApiResponse = 
/** status 200 OK */ ScrumboardMember;
export type GetScrumboardMemberApiArg = string /** member id */;
export type UpdateScrumboardMemberApiResponse = unknown;
export type UpdateScrumboardMemberApiArg = PartialDeep<ScrumboardMember>;
export type DeleteScrumboardMemberApiResponse = unknown;
export type DeleteScrumboardMemberApiArg = string /** member id */;
export type GetScrumboardBoardListApiResponse = 
/** status 200 OK */ ScrumboardList;
export type GetScrumboardBoardListApiArg = {
    listId: string;
    boardId: string;
};
export type UpdateScrumboardBoardListApiResponse = unknown;
export type UpdateScrumboardBoardListApiArg = {
    boardId: string;
    list: PartialDeep<ScrumboardList>;
};
export type DeleteScrumboardBoardListApiResponse = unknown;
export type DeleteScrumboardBoardListApiArg = {
    listId: string;
    boardId: string;
};
export type GetScrumboardBoardLabelsApiResponse = 
/** status 200 OK */ ScrumboardLabel[];
export type GetScrumboardBoardLabelsApiArg = string /** board id */;
export type CreateScrumboardBoardLabelApiResponse = unknown;
export type CreateScrumboardBoardLabelApiArg = {
    boardId: string;
    label: PartialDeep<ScrumboardLabel>;
};
export type GetScrumboardBoardLabelApiResponse = 
/** status 200 OK */ ScrumboardLabel;
export type GetScrumboardBoardLabelApiArg = {
    labelId: string;
    boardId: string;
};
export type UpdateScrumboardBoardLabelApiResponse = unknown;
export type UpdateScrumboardBoardLabelApiArg = {
    boardId: string;
    label: PartialDeep<ScrumboardLabel>;
};
export type DeleteScrumboardBoardLabelApiResponse = unknown;
export type DeleteScrumboardBoardLabelApiArg = {
    labelId: string;
    boardId: string;
};
export type GetScrumboardBoardCardListApiResponse = 
/** status 200 OK */ ScrumboardCard[];
export type GetScrumboardBoardCardListApiArg = string /** board id */;
export type CreateScrumboardBoardCardApiResponse = unknown;
export type CreateScrumboardBoardCardApiArg = {
    boardId: string;
    listId: string;
    card: PartialDeep<ScrumboardCard>;
};
export type UpdateScrumboardBoardCardApiResponse = unknown;
export type UpdateScrumboardBoardCardApiArg = {
    boardId: string;
    card: PartialDeep<ScrumboardCard>;
};
export type DeleteScrumboardBoardCardApiResponse = unknown;
export type DeleteScrumboardBoardCardApiArg = {
    cardId: string;
    boardId: string;
};
export type GetScrumboardBoardsApiResponse = 
/** status 200 OK */ ScrumboardBoard[];
export type GetScrumboardBoardsApiArg = void;
export type CreateScrumboardBoardApiResponse = unknown;
export type CreateScrumboardBoardApiArg = PartialDeep<ScrumboardBoard>;
export type GetScrumboardBoardApiResponse = 
/** status 200 OK */ ScrumboardBoard;
export type GetScrumboardBoardApiArg = string /** board id */;
export type UpdateScrumboardBoardApiResponse = unknown;
export type UpdateScrumboardBoardApiArg = PartialDeep<ScrumboardBoard>;
export type DeleteScrumboardBoardApiResponse = unknown;
export type DeleteScrumboardBoardApiArg = string /** board id */;
export type UpdateScrumboardBoardListOrderApiResponse = unknown;
export type UpdateScrumboardBoardListOrderApiArg = {
    orderResult: {
        source: DropResult["source"];
        destination: DropResult["destination"];
    };
    board: ScrumboardBoard;
};
export type UpdateScrumboardBoardCardOrderApiResponse = unknown;
export type UpdateScrumboardBoardCardOrderApiArg = {
    orderResult: {
        source: DropResult["source"];
        destination: DropResult["destination"];
    };
    board: ScrumboardBoard;
};
export type ScrumboardMember = {
    id: string;
    name: string;
    avatar: string;
    class: string;
};
export type ScrumboardList = {
    id: string;
    boardId: string;
    title: string;
};
export type ScrumboardBoardList = {
    id: string;
    cards: ScrumboardCard["id"][];
};
export type ScrumboardLabel = {
    id: string;
    boardId: string;
    title: string;
};
export type ScrumboardAttachment = {
    id: string;
    name: string;
    src: string;
    url: string;
    time: number;
    type: string;
};
export type ScrumboardCheckListItem = {
    id: number;
    name: string;
    checked: boolean;
};
export type ScrumboardChecklist = {
    id?: string;
    name: string;
    checkItems: ScrumboardCheckListItem[];
};
export type ScrumboardCard = {
    id: string;
    boardId: string;
    listId: string;
    title: string;
    description: string;
    labels: string[];
    dueDate?: number | null;
    attachmentCoverId: string;
    memberIds: string[];
    attachments: ScrumboardAttachment[];
    subscribed: boolean;
    checklists: ScrumboardChecklist[];
    activities: {
        id: string;
        type: string;
        idMember: string;
        message: string;
        time: number;
    }[];
};
export type ScrumboardBoard = {
    id: string;
    title: string;
    description: string;
    icon: string;
    lastActivity: string;
    members: string[];
    settings: {
        subscribed: boolean;
        cardCoverImages: boolean;
    };
    lists: {
        id: string;
        cards?: string[];
    }[];
};
export type ScrumboardComment = {
    id: string;
    type: string;
    idMember: string;
    message: string;
    time: number;
};
export declare const useGetScrumboardMembersQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetScrumboardMembersApiResponse;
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
    currentData?: GetScrumboardMembersApiResponse;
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
    currentData?: GetScrumboardMembersApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetScrumboardMembersApiResponse;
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
    data: GetScrumboardMembersApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetScrumboardMembersApiResponse;
} | {
    data?: GetScrumboardMembersApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetScrumboardMembersApiResponse;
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
        currentData?: GetScrumboardMembersApiResponse;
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
        currentData?: GetScrumboardMembersApiResponse;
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
        currentData?: GetScrumboardMembersApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetScrumboardMembersApiResponse;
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
        data: GetScrumboardMembersApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetScrumboardMembersApiResponse;
    } | {
        data?: GetScrumboardMembersApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetScrumboardMembersApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardMembersApiResponse, "apiService", unknown>>;
}, useCreateScrumboardMemberMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: ScrumboardMember) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<ScrumboardMember, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: ScrumboardMember;
    reset: () => void;
}], useGetScrumboardBoardListsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetScrumboardBoardListsApiResponse;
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
    currentData?: GetScrumboardBoardListsApiResponse;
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
    currentData?: GetScrumboardBoardListsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetScrumboardBoardListsApiResponse;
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
    data: GetScrumboardBoardListsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetScrumboardBoardListsApiResponse;
} | {
    data?: GetScrumboardBoardListsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetScrumboardBoardListsApiResponse;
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
        currentData?: GetScrumboardBoardListsApiResponse;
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
        currentData?: GetScrumboardBoardListsApiResponse;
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
        currentData?: GetScrumboardBoardListsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetScrumboardBoardListsApiResponse;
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
        data: GetScrumboardBoardListsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetScrumboardBoardListsApiResponse;
    } | {
        data?: GetScrumboardBoardListsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetScrumboardBoardListsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardListsApiResponse, "apiService", unknown>>;
}, useCreateScrumboardBoardListMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: CreateScrumboardBoardListApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateScrumboardBoardListApiArg;
    reset: () => void;
}], useGetScrumboardMemberQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: ScrumboardMember;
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
    currentData?: ScrumboardMember;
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
    currentData?: ScrumboardMember;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: ScrumboardMember;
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
    data: ScrumboardMember;
    fulfilledTimeStamp: number;
    currentData: ScrumboardMember;
} | {
    data?: ScrumboardMember;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardMember;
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
        currentData?: ScrumboardMember;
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
        currentData?: ScrumboardMember;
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
        currentData?: ScrumboardMember;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: ScrumboardMember;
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
        data: ScrumboardMember;
        fulfilledTimeStamp: number;
        currentData: ScrumboardMember;
    } | {
        data?: ScrumboardMember;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardMember;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardMember, "apiService", unknown>>;
}, useUpdateScrumboardMemberMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardMember, {}>) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardMember, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardMember, {}>;
    reset: () => void;
}], useDeleteScrumboardMemberMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: string;
    reset: () => void;
}], useGetScrumboardBoardListQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: ScrumboardList;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetScrumboardBoardListApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardList;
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
    originalArgs?: GetScrumboardBoardListApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardList;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: ScrumboardList;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: GetScrumboardBoardListApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: ScrumboardList;
    fulfilledTimeStamp: number;
    currentData: ScrumboardList;
} | {
    data?: ScrumboardList;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetScrumboardBoardListApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardList;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: typeof import("@reduxjs/toolkit/query").skipToken | GetScrumboardBoardListApiArg, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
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
        currentData?: ScrumboardList;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetScrumboardBoardListApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardList;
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
        originalArgs?: GetScrumboardBoardListApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardList;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: ScrumboardList;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: GetScrumboardBoardListApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: ScrumboardList;
        fulfilledTimeStamp: number;
        currentData: ScrumboardList;
    } | {
        data?: ScrumboardList;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetScrumboardBoardListApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardList;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardList, "apiService", unknown>>;
}, useUpdateScrumboardBoardListMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: UpdateScrumboardBoardListApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: UpdateScrumboardBoardListApiArg;
    reset: () => void;
}], useDeleteScrumboardBoardListMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: DeleteScrumboardBoardListApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: DeleteScrumboardBoardListApiArg;
    reset: () => void;
}], useGetScrumboardBoardLabelsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetScrumboardBoardLabelsApiResponse;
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
    currentData?: GetScrumboardBoardLabelsApiResponse;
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
    currentData?: GetScrumboardBoardLabelsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetScrumboardBoardLabelsApiResponse;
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
    data: GetScrumboardBoardLabelsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetScrumboardBoardLabelsApiResponse;
} | {
    data?: GetScrumboardBoardLabelsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetScrumboardBoardLabelsApiResponse;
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
        currentData?: GetScrumboardBoardLabelsApiResponse;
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
        currentData?: GetScrumboardBoardLabelsApiResponse;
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
        currentData?: GetScrumboardBoardLabelsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetScrumboardBoardLabelsApiResponse;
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
        data: GetScrumboardBoardLabelsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetScrumboardBoardLabelsApiResponse;
    } | {
        data?: GetScrumboardBoardLabelsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetScrumboardBoardLabelsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardLabelsApiResponse, "apiService", unknown>>;
}, useCreateScrumboardBoardLabelMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: CreateScrumboardBoardLabelApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateScrumboardBoardLabelApiArg;
    reset: () => void;
}], useGetScrumboardBoardLabelQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: ScrumboardLabel;
    isFetching: false;
    isSuccess: false;
    isError: false;
    isUninitialized: true;
} | {
    error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetScrumboardBoardLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardLabel;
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
    originalArgs?: GetScrumboardBoardLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardLabel;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: ScrumboardLabel;
    fulfilledTimeStamp: number;
} | {
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    originalArgs?: GetScrumboardBoardLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: false;
    error: undefined;
    data: ScrumboardLabel;
    fulfilledTimeStamp: number;
    currentData: ScrumboardLabel;
} | {
    data?: ScrumboardLabel;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: GetScrumboardBoardLabelApiArg;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardLabel;
    isUninitialized: false;
    isFetching: false;
    isSuccess: false;
    isError: true;
    error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
}) & {
    status: import("@reduxjs/toolkit/query").QueryStatus;
}>(arg: typeof import("@reduxjs/toolkit/query").skipToken | GetScrumboardBoardLabelApiArg, options?: import("@reduxjs/toolkit/query").SubscriptionOptions & {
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
        currentData?: ScrumboardLabel;
        isFetching: false;
        isSuccess: false;
        isError: false;
        isUninitialized: true;
    } | {
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetScrumboardBoardLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardLabel;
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
        originalArgs?: GetScrumboardBoardLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardLabel;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: ScrumboardLabel;
        fulfilledTimeStamp: number;
    } | {
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        originalArgs?: GetScrumboardBoardLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: false;
        error: undefined;
        data: ScrumboardLabel;
        fulfilledTimeStamp: number;
        currentData: ScrumboardLabel;
    } | {
        data?: ScrumboardLabel;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: GetScrumboardBoardLabelApiArg;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardLabel;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardLabel, "apiService", unknown>>;
}, useUpdateScrumboardBoardLabelMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: UpdateScrumboardBoardLabelApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: UpdateScrumboardBoardLabelApiArg;
    reset: () => void;
}], useDeleteScrumboardBoardLabelMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: DeleteScrumboardBoardLabelApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: DeleteScrumboardBoardLabelApiArg;
    reset: () => void;
}], useGetScrumboardBoardCardsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetScrumboardBoardCardListApiResponse;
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
    currentData?: GetScrumboardBoardCardListApiResponse;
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
    currentData?: GetScrumboardBoardCardListApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetScrumboardBoardCardListApiResponse;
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
    data: GetScrumboardBoardCardListApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetScrumboardBoardCardListApiResponse;
} | {
    data?: GetScrumboardBoardCardListApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetScrumboardBoardCardListApiResponse;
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
        currentData?: GetScrumboardBoardCardListApiResponse;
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
        currentData?: GetScrumboardBoardCardListApiResponse;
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
        currentData?: GetScrumboardBoardCardListApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetScrumboardBoardCardListApiResponse;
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
        data: GetScrumboardBoardCardListApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetScrumboardBoardCardListApiResponse;
    } | {
        data?: GetScrumboardBoardCardListApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetScrumboardBoardCardListApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardCardListApiResponse, "apiService", unknown>>;
}, useCreateScrumboardBoardCardMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: CreateScrumboardBoardCardApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: CreateScrumboardBoardCardApiArg;
    reset: () => void;
}], useUpdateScrumboardBoardCardMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: UpdateScrumboardBoardCardApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: UpdateScrumboardBoardCardApiArg;
    reset: () => void;
}], useDeleteScrumboardBoardCardMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: DeleteScrumboardBoardCardApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: DeleteScrumboardBoardCardApiArg;
    reset: () => void;
}], useGetScrumboardBoardsQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: GetScrumboardBoardsApiResponse;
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
    currentData?: GetScrumboardBoardsApiResponse;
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
    currentData?: GetScrumboardBoardsApiResponse;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: GetScrumboardBoardsApiResponse;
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
    data: GetScrumboardBoardsApiResponse;
    fulfilledTimeStamp: number;
    currentData: GetScrumboardBoardsApiResponse;
} | {
    data?: GetScrumboardBoardsApiResponse;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: void;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: GetScrumboardBoardsApiResponse;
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
        currentData?: GetScrumboardBoardsApiResponse;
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
        currentData?: GetScrumboardBoardsApiResponse;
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
        currentData?: GetScrumboardBoardsApiResponse;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: GetScrumboardBoardsApiResponse;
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
        data: GetScrumboardBoardsApiResponse;
        fulfilledTimeStamp: number;
        currentData: GetScrumboardBoardsApiResponse;
    } | {
        data?: GetScrumboardBoardsApiResponse;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: void;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: GetScrumboardBoardsApiResponse;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardsApiResponse, "apiService", unknown>>;
}, useCreateScrumboardBoardMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>;
    reset: () => void;
}], useGetScrumboardBoardQuery: <R extends Record<string, any> = ({
    error?: undefined;
    data?: undefined;
    isLoading: false;
    requestId?: undefined;
    status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
    fulfilledTimeStamp?: undefined;
    originalArgs?: undefined;
    endpointName?: string;
    startedTimeStamp?: undefined;
    currentData?: ScrumboardBoard;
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
    currentData?: ScrumboardBoard;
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
    currentData?: ScrumboardBoard;
    isUninitialized: false;
    isError: false;
    isSuccess: true;
    isFetching: true;
    error: undefined;
    data: ScrumboardBoard;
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
    data: ScrumboardBoard;
    fulfilledTimeStamp: number;
    currentData: ScrumboardBoard;
} | {
    data?: ScrumboardBoard;
    isLoading: false;
    requestId?: string;
    status: import("@reduxjs/toolkit/query").QueryStatus;
    fulfilledTimeStamp?: number;
    originalArgs?: string;
    endpointName?: string;
    startedTimeStamp?: number;
    currentData?: ScrumboardBoard;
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
        currentData?: ScrumboardBoard;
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
        currentData?: ScrumboardBoard;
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
        currentData?: ScrumboardBoard;
        isUninitialized: false;
        isError: false;
        isSuccess: true;
        isFetching: true;
        error: undefined;
        data: ScrumboardBoard;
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
        data: ScrumboardBoard;
        fulfilledTimeStamp: number;
        currentData: ScrumboardBoard;
    } | {
        data?: ScrumboardBoard;
        isLoading: false;
        requestId?: string;
        status: import("@reduxjs/toolkit/query").QueryStatus;
        fulfilledTimeStamp?: number;
        originalArgs?: string;
        endpointName?: string;
        startedTimeStamp?: number;
        currentData?: ScrumboardBoard;
        isUninitialized: false;
        isFetching: false;
        isSuccess: false;
        isError: true;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    }) & {
        status: import("@reduxjs/toolkit/query").QueryStatus;
    }) => R;
}) => [R][R extends any ? 0 : never] & {
    refetch: () => import("@reduxjs/toolkit/query").QueryActionCreatorResult<import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardBoard, "apiService", unknown>>;
}, useUpdateScrumboardBoardMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>;
    reset: () => void;
}], useDeleteScrumboardBoardMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: string) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: string;
    reset: () => void;
}], useUpdateScrumboardBoardListOrderMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: UpdateScrumboardBoardListOrderApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: UpdateScrumboardBoardListOrderApiArg;
    reset: () => void;
}], useUpdateScrumboardBoardCardOrderMutation: <R extends Record<string, any> = ({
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
}) => readonly [(arg: UpdateScrumboardBoardCardOrderApiArg) => import("@reduxjs/toolkit/query").MutationActionCreatorResult<import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>>, import("@reduxjs/toolkit/query").TSHelpersNoInfer<R> & {
    originalArgs?: UpdateScrumboardBoardCardOrderApiArg;
    reset: () => void;
}];
export declare const selectLabelById: (boardId: string, id: string) => ((state: import("@reduxjs/toolkit/query").RootState<import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", never> & {
    getScrumboardMembers: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardMembersApiResponse, "apiService", unknown>;
    createScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<ScrumboardMember, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardMember: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardMember, "apiService", unknown>;
    updateScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardMember, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardLists: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardListsApiResponse, "apiService", unknown>;
    createScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardList: import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardList, "apiService", unknown>;
    updateScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardLabels: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardLabelsApiResponse, "apiService", unknown>;
    createScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardLabel: import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardLabel, "apiService", unknown>;
    updateScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoardCards: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardCardListApiResponse, "apiService", unknown>;
    createScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    updateScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoards: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardsApiResponse, "apiService", unknown>;
    createScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    getScrumboardBoard: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardBoard, "apiService", unknown>;
    updateScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    deleteScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    updateScrumboardBoardListOrder: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    updateScrumboardBoardCardOrder: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
}, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", "apiService">) => ScrumboardLabel) & {
    clearCache: () => void;
    resultsCount: () => number;
    resetResultsCount: () => void;
} & {
    resultFunc: (resultFuncArgs_0: ({
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        originalArgs?: undefined;
        data?: undefined;
        error?: undefined;
        requestId?: undefined;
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
        error: undefined;
        requestId: string;
        originalArgs: string;
        endpointName: string;
        startedTimeStamp: number;
        data: GetScrumboardBoardLabelsApiResponse;
        fulfilledTimeStamp: number;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        originalArgs: string;
        requestId: string;
        data?: GetScrumboardBoardLabelsApiResponse;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        data?: GetScrumboardBoardLabelsApiResponse;
        requestId: string;
        fulfilledTimeStamp?: number;
        originalArgs: string;
        endpointName: string;
        startedTimeStamp: number;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => ScrumboardLabel;
    memoizedResultFunc: ((resultFuncArgs_0: ({
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        originalArgs?: undefined;
        data?: undefined;
        error?: undefined;
        requestId?: undefined;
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
        error: undefined;
        requestId: string;
        originalArgs: string;
        endpointName: string;
        startedTimeStamp: number;
        data: GetScrumboardBoardLabelsApiResponse;
        fulfilledTimeStamp: number;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        originalArgs: string;
        requestId: string;
        data?: GetScrumboardBoardLabelsApiResponse;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        data?: GetScrumboardBoardLabelsApiResponse;
        requestId: string;
        fulfilledTimeStamp?: number;
        originalArgs: string;
        endpointName: string;
        startedTimeStamp: number;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })) => ScrumboardLabel) & {
        clearCache: () => void;
        resultsCount: () => number;
        resetResultsCount: () => void;
    };
    lastResult: () => ScrumboardLabel;
    dependencies: [(state: import("@reduxjs/toolkit/query").RootState<import("@reduxjs/toolkit/query").UpdateDefinitions<{}, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", never> & {
        getScrumboardMembers: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardMembersApiResponse, "apiService", unknown>;
        createScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<ScrumboardMember, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardMember: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardMember, "apiService", unknown>;
        updateScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardMember, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        deleteScrumboardMember: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoardLists: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardListsApiResponse, "apiService", unknown>;
        createScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoardList: import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardList, "apiService", unknown>;
        updateScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        deleteScrumboardBoardList: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardListApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoardLabels: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardLabelsApiResponse, "apiService", unknown>;
        createScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoardLabel: import("@reduxjs/toolkit/query").QueryDefinition<GetScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardLabel, "apiService", unknown>;
        updateScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        deleteScrumboardBoardLabel: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardLabelApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoardCards: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardCardListApiResponse, "apiService", unknown>;
        createScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<CreateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        updateScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        deleteScrumboardBoardCard: import("@reduxjs/toolkit/query").MutationDefinition<DeleteScrumboardBoardCardApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoards: import("@reduxjs/toolkit/query").QueryDefinition<void, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", GetScrumboardBoardsApiResponse, "apiService", unknown>;
        createScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        getScrumboardBoard: import("@reduxjs/toolkit/query").QueryDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", ScrumboardBoard, "apiService", unknown>;
        updateScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<import("type-fest/source/partial-deep").PartialObjectDeep<ScrumboardBoard, {}>, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        deleteScrumboardBoard: import("@reduxjs/toolkit/query").MutationDefinition<string, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        updateScrumboardBoardListOrder: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardListOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
        updateScrumboardBoardCardOrder: import("@reduxjs/toolkit/query").MutationDefinition<UpdateScrumboardBoardCardOrderApiArg, import("@reduxjs/toolkit/query").BaseQueryFn<import("axios").AxiosRequestConfig<unknown>, unknown, import("axios").AxiosError<unknown, any>, {}, {}>, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", unknown, "apiService", unknown>;
    }, "scrumboard_members" | "scrumboard_board_lists" | "scrumboard_member" | "scrumboard_board_list" | "scrumboard_board_labels" | "scrumboard_board_label" | "scrumboard_board_cards" | "scrumboard_board_card" | "scrumboard_boards" | "scrumboard_board", "apiService">) => ({
        status: import("@reduxjs/toolkit/query").QueryStatus.uninitialized;
        originalArgs?: undefined;
        data?: undefined;
        error?: undefined;
        requestId?: undefined;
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
        error: undefined;
        requestId: string;
        originalArgs: string;
        endpointName: string;
        startedTimeStamp: number;
        data: GetScrumboardBoardLabelsApiResponse;
        fulfilledTimeStamp: number;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.fulfilled;
        isUninitialized: false;
        isLoading: false;
        isSuccess: true;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        originalArgs: string;
        requestId: string;
        data?: GetScrumboardBoardLabelsApiResponse;
        error?: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
        endpointName: string;
        startedTimeStamp: number;
        fulfilledTimeStamp?: number;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.pending;
        isUninitialized: false;
        isLoading: true;
        isSuccess: false;
        isError: false;
    }) | ({
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        data?: GetScrumboardBoardLabelsApiResponse;
        requestId: string;
        fulfilledTimeStamp?: number;
        originalArgs: string;
        endpointName: string;
        startedTimeStamp: number;
        error: import("@reduxjs/toolkit").SerializedError | import("axios").AxiosError<unknown, any>;
    } & {
        status: import("@reduxjs/toolkit/query").QueryStatus.rejected;
        isUninitialized: false;
        isLoading: false;
        isSuccess: false;
        isError: true;
    })];
    recomputations: () => number;
    resetRecomputations: () => void;
    dependencyRecomputations: () => number;
    resetDependencyRecomputations: () => void;
} & {
    memoize: typeof import("reselect").weakMapMemoize;
    argsMemoize: typeof import("reselect").weakMapMemoize;
};
