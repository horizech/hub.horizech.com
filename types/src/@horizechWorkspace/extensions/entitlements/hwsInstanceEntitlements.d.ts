export interface HWSEntitlementsItem {
    Id: string;
    Name: string;
    Code: string;
    Value: string;
}
export interface HWSInstanceEntitlementsInterface {
    setEntitlements: (items: HWSEntitlementsItem[]) => void;
    getEntitlement: (code: string) => HWSEntitlementsItem | undefined;
    getValue: (code: string) => string | undefined;
    getAll: () => Record<string, HWSEntitlementsItem>;
}
export type HWSEntitlementsType = Record<string, HWSEntitlementsItem>;
declare class HWSInstanceEntitlements implements HWSInstanceEntitlementsInterface {
    private static instance;
    private entitlements;
    private constructor();
    static getInstance(): HWSInstanceEntitlements;
    setEntitlements(items: HWSEntitlementsItem[]): void;
    getEntitlement(code: string): HWSEntitlementsItem;
    getValue(code: string): string | undefined;
    getAll(): {
        [x: string]: HWSEntitlementsItem;
    };
}
export default HWSInstanceEntitlements;
