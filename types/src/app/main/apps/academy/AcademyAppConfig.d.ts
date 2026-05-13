/**
 * The Academy app config.
 */
declare const AcademyAppConfig: {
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
export default AcademyAppConfig;
