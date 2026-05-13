type HookFunction = (...args: any[]) => any;
export interface HWSHooksInterface {
    register: (name: string, hook: HookFunction) => void;
    get: (name: string) => HookFunction | undefined;
    unregister: (name: string) => void;
}
declare class HWSHooks implements HWSHooksInterface {
    private static instance;
    private hooks;
    private constructor();
    static getInstance(): HWSHooks;
    register(name: string, hook: HookFunction): void;
    get(name: string): HookFunction | undefined;
    unregister(name: string): void;
}
export default HWSHooks;
