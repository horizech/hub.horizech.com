/**
 * Route Configuration for Icons UI.
 */
declare const iconsUIConfig: {
    settings: {
        layout: {
            config: {};
        };
    };
    routes: {
        path: string;
        children: ({
            path: string;
            element: import("react/jsx-runtime").JSX.Element;
            children?: undefined;
        } | {
            path: string;
            children: {
                path: string;
                element: import("react/jsx-runtime").JSX.Element;
            }[];
            element?: undefined;
        })[];
    }[];
};
export default iconsUIConfig;
