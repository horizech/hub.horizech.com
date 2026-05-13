/**
 * The E-Commerce app configuration.
 */
declare const ECommerceAppConfig: {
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
export default ECommerceAppConfig;
