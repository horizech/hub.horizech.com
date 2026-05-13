import React from "react";
interface DownloadProvidersViewProps {
    selectedProviders: string[];
    componentsInfo: any;
    setAreProvidersDownloaded: (complete: boolean) => void;
}
declare const DownloadProvidersView: React.FC<DownloadProvidersViewProps>;
export default DownloadProvidersView;
