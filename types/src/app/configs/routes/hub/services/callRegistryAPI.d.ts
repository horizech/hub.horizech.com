import { APIResult } from "@horizechWorkspace/api_result";
export declare function callRegistryAPI<T = any>({ url, method, body, includeCredentials }: {
    url: any;
    method?: string;
    body?: any;
    includeCredentials?: boolean;
}): Promise<APIResult>;
