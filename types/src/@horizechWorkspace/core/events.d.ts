export declare const Events: {
    publish: (eventName: string, data: any) => void;
    subscribe: (eventName: string, listener: any) => void;
    unsubscribe: (eventName: string, listener: any) => void;
};
