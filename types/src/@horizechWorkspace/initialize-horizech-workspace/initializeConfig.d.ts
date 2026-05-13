declare const InitializeConfig: {
    settings: {
        layout: {
            config: {
                navbar: {
                    display: boolean;
                };
                toolbar: {
                    display: boolean;
                };
                footer: {
                    display: boolean;
                };
                leftSidePanel: {
                    display: boolean;
                };
                rightSidePanel: {
                    display: boolean;
                };
            };
        };
    };
    routes: {
        path: string;
        element: import("react/jsx-runtime").JSX.Element;
    }[];
};
export default InitializeConfig;
