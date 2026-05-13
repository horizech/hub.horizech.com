/**
 * The Layout2 Config object.
 */
declare const Layout2Config: {
    title: string;
    defaults: {
        mode: string;
        containerWidth: number;
        navbar: {
            display: boolean;
            style: string;
            folded: boolean;
        };
        toolbar: {
            display: boolean;
            style: string;
            position: string;
        };
        footer: {
            display: boolean;
            style: string;
        };
        leftSidePanel: {
            display: boolean;
        };
        rightSidePanel: {
            display: boolean;
        };
    };
    form: {
        mode: {
            title: string;
            type: string;
            options: {
                name: string;
                value: string;
            }[];
        };
        containerWidth: {
            title: string;
            type: string;
        };
        navbar: {
            type: string;
            title: string;
            children: {
                display: {
                    title: string;
                    type: string;
                };
                style: {
                    title: string;
                    type: string;
                    options: {
                        name: string;
                        value: string;
                    }[];
                };
            };
        };
        toolbar: {
            type: string;
            title: string;
            children: {
                display: {
                    title: string;
                    type: string;
                };
                position: {
                    title: string;
                    type: string;
                    options: {
                        name: string;
                        value: string;
                    }[];
                };
                style: {
                    title: string;
                    type: string;
                    options: {
                        name: string;
                        value: string;
                    }[];
                };
            };
        };
        footer: {
            type: string;
            title: string;
            children: {
                display: {
                    title: string;
                    type: string;
                };
                style: {
                    title: string;
                    type: string;
                    options: {
                        name: string;
                        value: string;
                    }[];
                };
            };
        };
    };
};
export type Layout2ConfigDefaultsType = (typeof Layout2Config)["defaults"];
export default Layout2Config;
