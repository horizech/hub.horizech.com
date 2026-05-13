/**
 * The ContactsApp configuration.
 */
declare const ContactsAppConfig: {
    settings: {
        layout: {
            config: {};
        };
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
export default ContactsAppConfig;
