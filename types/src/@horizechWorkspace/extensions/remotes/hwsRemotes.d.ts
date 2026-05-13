export interface HWSRemotesInterface {
    setRemote: (name: string, url: string) => void;
    getRemote: (name: string) => string | undefined;
    getAllRemotes: () => Record<string, string>;
}
export type HWSRemotesType = Record<string, string>;
declare class HWSRemotes implements HWSRemotesInterface {
    private static instance;
    private remotes;
    private constructor();
    static getInstance(): HWSRemotes;
    setRemote(name: string, url: string): void;
    getRemote(name: string): string | undefined;
    getAllRemotes(): HWSRemotesType;
}
export default HWSRemotes;
