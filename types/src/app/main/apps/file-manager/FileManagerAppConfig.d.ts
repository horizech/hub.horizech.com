/**
 * The file manager app config.
 */
declare const FileManagerAppConfig: {
    settings: {
        layout: {
            config: {};
        };
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
        children: {
            element: import("react/jsx-runtime").JSX.Element;
            path: string;
        }[];
    }[];
};
export default FileManagerAppConfig;
