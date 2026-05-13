/**
 * The Profile app config.
 */
declare const profileAppConfig: {
    settings: {
        layout: {
            config: {};
        };
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
    }[];
};
export default profileAppConfig;
