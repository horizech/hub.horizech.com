export type SliceEntry = {
    slice: any;
    reducer: any;
    actions?: any;
    selectors?: Record<string, (state: any) => any>;
};
export type Listener = () => void;
export interface HWSSliceInterface {
    registerSlice: (key: string, slice: SliceEntry) => void;
    getSlices: () => Record<string, SliceEntry>;
    hasSlice: (key: string) => boolean;
    getSlice: (key: string) => SliceEntry | undefined;
    subscribe: (listener: Listener) => () => void;
}
declare class HWSSlice implements HWSSliceInterface {
    private static instance;
    private slices;
    private listeners;
    private constructor();
    static getInstance(): HWSSlice;
    registerSlice(key: string, slice: SliceEntry): void;
    getSlices(): Record<string, SliceEntry>;
    hasSlice(key: string): boolean;
    getSlice(key: string): SliceEntry | undefined;
    subscribe(listener: Listener): () => void;
    private notifyListeners;
}
export default HWSSlice;
