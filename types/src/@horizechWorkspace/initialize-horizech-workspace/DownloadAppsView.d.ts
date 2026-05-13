import React from "react";
interface AppComponent {
    Code: string;
    Name: string;
}
interface DownloadAppsViewProps {
    selectedApps: string[];
    componentsInfo: {
        Apps?: AppComponent[];
    };
    setAreAppsDownloaded: (complete: boolean) => void;
}
declare const DownloadAppsView: React.FC<DownloadAppsViewProps>;
export default DownloadAppsView;
