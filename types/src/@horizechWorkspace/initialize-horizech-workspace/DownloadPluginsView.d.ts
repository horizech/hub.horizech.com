import React from "react";
interface DownloadPluginsViewProps {
    selectedPlugins: string[];
    componentsInfo: any;
    setArePluginsDownloaded: (complete: boolean) => void;
}
declare const DownloadPluginsView: React.FC<DownloadPluginsViewProps>;
export default DownloadPluginsView;
