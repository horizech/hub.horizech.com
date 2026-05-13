export declare enum PackageChannel {
    DEV = "dev",
    BETA = "beta",
    STABLE = "stable"
}
export interface PackageChannelConfig {
    label: string;
    value: PackageChannel;
    color: string;
    textColor?: string;
}
export declare const PACKAGE_CHANNELS: PackageChannelConfig[];
export declare const ALL_CHANNEL_OPTION: {
    label: string;
    value: string;
    color: string;
    textColor: string;
};
export declare const getPackageChannelConfig: (channel?: string) => PackageChannelConfig;
