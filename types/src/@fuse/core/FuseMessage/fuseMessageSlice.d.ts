import { Slice } from "@reduxjs/toolkit";
import { ReactElement } from "react";
import { RootState } from "app/store/store";
/**
 * The type definition for the initial state of the message slice.
 */
export type FuseMessageState = {
    state: boolean;
    options: {
        variant: "success" | "error" | "warning" | "info";
        anchorOrigin: {
            vertical: "top" | "bottom";
            horizontal: "left" | "center" | "right";
        };
        autoHideDuration: number | null;
        message: ReactElement | string;
    };
};
/**
 * The Message slice.
 */
export declare const fuseMessageSlice: Slice;
export declare const showMessage: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<`${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPayload<any, `${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, any> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, any>, hideMessage: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<`${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPayload<any, `${string}/${string}`> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, never, any> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, never> | import("@reduxjs/toolkit").ActionCreatorWithPreparedPayload<any[], any, `${string}/${string}`, any, any>;
/**
 * Selectors (✅ FIXED — now typed and exported manually)
 */
export declare const selectFuseMessageState: (state: RootState) => any;
export declare const selectFuseMessageOptions: (state: RootState) => any;
declare const _default: import("redux").Reducer<any, import("redux").UnknownAction, any>;
export default _default;
