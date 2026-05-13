import { Extension } from "./Extension";
type Listener = () => void;
export interface HWSExtensionInterface {
    registerExtension(extension: Extension): void;
    getExtensions(target: string): Extension[];
    subscribe(listener: Listener): () => void;
}
declare class HWSExtension {
    private static instance;
    private extensions;
    private listeners;
    private constructor();
    static getInstance(): HWSExtension;
    registerExtension(extension: Extension): void;
    getExtensions(target: string): Extension[];
    subscribe(listener: Listener): () => void;
    private notifyListeners;
}
export default HWSExtension;
