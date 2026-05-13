/**
 * The scrumboard app config.
 */
declare const ScrumboardAppConfig: {
    settings: {
        layout: {};
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
        children: {
            path: string;
            element: import("react/jsx-runtime").JSX.Element;
        }[];
    }[];
};
export default ScrumboardAppConfig;
