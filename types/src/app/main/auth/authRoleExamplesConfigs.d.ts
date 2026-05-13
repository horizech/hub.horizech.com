/**
 * Auth Role Examples Config
 */
declare const authRoleExamplesConfigs: {
    settings: {
        layout: {
            config: {};
        };
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
    }[];
}[];
export default authRoleExamplesConfigs;
