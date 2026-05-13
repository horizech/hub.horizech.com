import SimpleWithSidebarsNormalScrollComponent from './simple/with-sidebars/SimpleWithSidebarsNormalScrollComponent';
import SimpleWithSidebarsPageScrollComponent from './simple/with-sidebars/SimpleWithSidebarsPageScrollComponent';
import SimpleWithSidebarsContentScrollComponent from './simple/with-sidebars/SimpleWithSidebarsContentScrollComponent';
import SimpleFullWidthNormalScrollComponent from './simple/full-width/SimpleFullWidthNormalScrollComponent';
import SimpleFullWidthPageScrollComponent from './simple/full-width/SimpleFullWidthPageScrollComponent';
import SimpleFullWidthContentScrollComponent from './simple/full-width/SimpleFullWidthContentScrollComponent';
import CardedFullWidthNormalScrollComponent from './carded/full-width/CardedFullWidthNormalScrollComponent';
import CardedFullWidthPageScrollComponent from './carded/full-width/CardedFullWidthPageScrollComponent';
import CardedFullWidthContentScrollComponent from './carded/full-width/CardedFullWidthContentScrollComponent';
import CardedWithSidebarsNormalScrollComponent from './carded/with-sidebars/CardedWithSidebarsNormalScrollComponent';
import CardedWithSidebarsPageScrollComponent from './carded/with-sidebars/CardedWithSidebarsPageScrollComponent';
import CardedWithSidebarsContentScrollComponent from './carded/with-sidebars/CardedWithSidebarsContentScrollComponent';
export declare const overviews: {
    carded: {
        fullWidth: {
            title: string;
            description: string;
            availableOptions: {
                value: string;
                title: string;
            }[];
            selectedOption: string;
            options: {
                normalScroll: {
                    description: string;
                    link: string;
                    component: typeof CardedFullWidthNormalScrollComponent;
                };
                pageScroll: {
                    description: string;
                    link: string;
                    component: typeof CardedFullWidthPageScrollComponent;
                };
                contentScroll: {
                    description: string;
                    link: string;
                    component: typeof CardedFullWidthContentScrollComponent;
                };
            };
        };
        withSidebars: {
            title: string;
            description: string;
            availableOptions: {
                value: string;
                title: string;
            }[];
            selectedOption: string;
            options: {
                normalScroll: {
                    description: string;
                    link: string;
                    component: typeof CardedWithSidebarsNormalScrollComponent;
                };
                pageScroll: {
                    description: string;
                    link: string;
                    component: typeof CardedWithSidebarsPageScrollComponent;
                };
                contentScroll: {
                    description: string;
                    link: string;
                    component: typeof CardedWithSidebarsContentScrollComponent;
                };
            };
        };
    };
    simple: {
        fullWidth: {
            title: string;
            description: string;
            availableOptions: {
                value: string;
                title: string;
            }[];
            selectedOption: string;
            options: {
                normalScroll: {
                    description: string;
                    link: string;
                    component: typeof SimpleFullWidthNormalScrollComponent;
                };
                pageScroll: {
                    description: string;
                    link: string;
                    component: typeof SimpleFullWidthPageScrollComponent;
                };
                contentScroll: {
                    description: string;
                    link: string;
                    component: typeof SimpleFullWidthContentScrollComponent;
                };
            };
        };
        withSidebars: {
            title: string;
            description: string;
            availableOptions: {
                value: string;
                title: string;
            }[];
            selectedOption: string;
            options: {
                normalScroll: {
                    description: string;
                    link: string;
                    component: typeof SimpleWithSidebarsNormalScrollComponent;
                };
                pageScroll: {
                    description: string;
                    link: string;
                    component: typeof SimpleWithSidebarsPageScrollComponent;
                };
                contentScroll: {
                    description: string;
                    link: string;
                    component: typeof SimpleWithSidebarsContentScrollComponent;
                };
            };
        };
    };
};
/**
 * The UI configuration for the page layouts.
 */
declare const pageLayoutsUIConfig: {
    settings: {
        layout: {
            config: {};
        };
    };
    routes: {
        path: string;
        children: ({
            path: string;
            element: import("react/jsx-runtime").JSX.Element;
            children?: undefined;
        } | {
            path: string;
            children: {
                path: string;
                children: {
                    path: string;
                    element: import("react/jsx-runtime").JSX.Element;
                }[];
            }[];
            element?: undefined;
        })[];
    }[];
};
export default pageLayoutsUIConfig;
