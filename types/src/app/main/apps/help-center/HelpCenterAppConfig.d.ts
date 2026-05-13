/**
 * The help center app config.
 */
declare const HelpCenterAppConfig: {
    settings: {
        layout: {};
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
        children: ({
            path: string;
            element: import("react/jsx-runtime").JSX.Element;
            children?: undefined;
        } | {
            path: string;
            element: import("react/jsx-runtime").JSX.Element;
            children: {
                path: string;
                element: import("react/jsx-runtime").JSX.Element;
            }[];
        })[];
    }[];
};
export default HelpCenterAppConfig;
