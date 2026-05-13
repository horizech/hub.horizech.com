import { Store } from "@reduxjs/toolkit";
import { showMessage, selectFuseMessageState, selectFuseMessageOptions } from "src/@fuse/core/FuseMessage/fuseMessageSlice";
type MessageOptions = Parameters<typeof showMessage>[0];
export interface HWSFuseMessageInterface {
    showMessage(options: MessageOptions): void;
    hide(): void;
    getOptions(): ReturnType<typeof selectFuseMessageOptions>;
    isVisible(): ReturnType<typeof selectFuseMessageState>;
    subscribe<T>(selector: (state: any) => T, callback: (value: T) => void): () => void;
}
declare class HWSFuseMessage implements HWSFuseMessageInterface {
    private static instance;
    private store;
    private constructor();
    static getInstance(store?: Store): HWSFuseMessage;
    showMessage(options: MessageOptions): void;
    hide(): void;
    getOptions(): any;
    isVisible(): any;
    subscribe<T>(selector: (state: any) => T, callback: (value: T) => void): () => void;
}
export default HWSFuseMessage;
