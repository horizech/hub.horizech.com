import { Constants as RawConstants } from "@horizechWorkspace/core/Constants";
export interface HWSConstantsInterface {
    getAll: () => typeof RawConstants;
    get: <T extends keyof typeof RawConstants>(key: T) => (typeof RawConstants)[T];
}
declare class HWSConstants implements HWSConstantsInterface {
    private static instance;
    private constants;
    private constructor();
    static getInstance(): HWSConstants;
    getAll(): {
        BaseUrl: string;
        version: string;
        HorizechWorkspace: string;
        horizechWorkspaceTranslationsNamespace: string;
    };
    get<T extends keyof typeof RawConstants>(key: T): {
        BaseUrl: string;
        version: string;
        HorizechWorkspace: string;
        horizechWorkspaceTranslationsNamespace: string;
    }[T];
}
export default HWSConstants;
