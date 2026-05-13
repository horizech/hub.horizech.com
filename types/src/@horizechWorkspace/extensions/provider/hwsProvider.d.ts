type Listener = () => void;
export interface HWSProviderInterface {
    setProviderData: (providerName: string, data: any) => void;
    getProviderData: (providerName: string) => any | null;
    subscribe: (listener: () => void) => () => void;
}
declare class HWSProvider {
    private static instance;
    private providers;
    private listeners;
    private constructor();
    static getInstance(): HWSProvider;
    setProviderData(providerName: string, data: any): void;
    getProviderData(providerName: string): any;
    subscribe(listener: Listener): () => void;
    private notifyListeners;
}
export default HWSProvider;
