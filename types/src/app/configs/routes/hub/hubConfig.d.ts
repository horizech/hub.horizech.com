declare const HubConfig: {
    path: string;
    element: import("react/jsx-runtime").JSX.Element;
    routes: ({
        index: boolean;
        element: import("react/jsx-runtime").JSX.Element;
        path?: undefined;
    } | {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
        index?: undefined;
    })[];
};
export default HubConfig;
