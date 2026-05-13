import React from "react";
export type HorizechWorkspaceContextType = {
    initializeHorizechWorkspace: () => void;
    isReady?: boolean;
};
export declare const HorizechWorkspaceContext: React.Context<HorizechWorkspaceContextType>;
export type HorizechWorkspaceProviderProps = {
    children: React.ReactNode;
};
declare function HorizechWorkspaceProvider(props: HorizechWorkspaceProviderProps): import("react/jsx-runtime").JSX.Element;
export default HorizechWorkspaceProvider;
