/**
 * The mailbox app config.
 */
declare const MailboxAppConfig: {
    settings: {
        layout: {};
    };
    routes: {
        path: string;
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
export default MailboxAppConfig;
