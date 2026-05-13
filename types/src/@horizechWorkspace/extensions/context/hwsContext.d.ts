import { Context } from "react";
export interface HWSContextInterface {
    setContext: (name: string, context: Context<any>) => void;
    getContext: (name: string) => Context<any> | undefined;
    getAllContexts: () => Record<string, Context<any>>;
}
declare class HWSContext implements HWSContextInterface {
    private static instance;
    private contexts;
    private constructor();
    static getInstance(): HWSContext;
    setContext(name: string, context: Context<any>): void;
    getContext(name: string): Context<any> | undefined;
    getAllContexts(): Record<string, Context<any>>;
}
export default HWSContext;
