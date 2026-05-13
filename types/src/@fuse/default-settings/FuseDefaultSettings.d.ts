import { ThemeOptions } from "@mui/material/styles/createTheme";
/**
 * The defaultSettings object defines the default settings for the Fuse application.
 */
export declare const defaultSettings: {
    customScrollbars: boolean;
    direction: string;
    theme: {
        main: {
            palette: {
                mode: string;
                text: {
                    primary: string;
                    secondary: string;
                    disabled: string;
                };
                common: {
                    black: string;
                    white: string;
                };
                primary: {
                    light: string;
                    main: string;
                    dark: string;
                    contrastDefaultColor: string;
                };
                secondary: {
                    light: string;
                    main: string;
                    dark: string;
                };
                background: {
                    paper: string;
                    default: string;
                };
                error: {
                    light: string;
                    main: string;
                    dark: string;
                };
            };
        };
        navbar: {
            palette: {
                mode: string;
                text: {
                    primary: string;
                    secondary: string;
                    disabled: string;
                };
                common: {
                    black: string;
                    white: string;
                };
                primary: {
                    light: string;
                    main: string;
                    dark: string;
                    contrastDefaultColor: string;
                };
                secondary: {
                    light: string;
                    main: string;
                    dark: string;
                };
                background: {
                    paper: string;
                    default: string;
                };
                error: {
                    light: string;
                    main: string;
                    dark: string;
                };
            };
        };
        toolbar: {
            palette: {
                mode: string;
                text: {
                    primary: string;
                    secondary: string;
                    disabled: string;
                };
                common: {
                    black: string;
                    white: string;
                };
                primary: {
                    light: string;
                    main: string;
                    dark: string;
                    contrastDefaultColor: string;
                };
                secondary: {
                    light: string;
                    main: string;
                    dark: string;
                };
                background: {
                    paper: string;
                    default: string;
                };
                error: {
                    light: string;
                    main: string;
                    dark: string;
                };
            };
        };
        footer: {
            palette: {
                mode: string;
                text: {
                    primary: string;
                    secondary: string;
                    disabled: string;
                };
                common: {
                    black: string;
                    white: string;
                };
                primary: {
                    light: string;
                    main: string;
                    dark: string;
                    contrastDefaultColor: string;
                };
                secondary: {
                    light: string;
                    main: string;
                    dark: string;
                };
                background: {
                    paper: string;
                    default: string;
                };
                error: {
                    light: string;
                    main: string;
                    dark: string;
                };
            };
        };
    };
};
/**
 * The getParsedQuerySettings function parses the query string to retrieve the default settings for the Fuse application.
 * It returns a FuseSettingsConfigType object that can be used to configure the application.
 */
export declare function getParsedQuerySettings(): {};
/**
 * The defaultThemeOptions object defines the default options for the MUI theme.
 */
export declare const defaultThemeOptions: {
    typography: {
        fontFamily: string;
        fontWeightLight: number;
        fontWeightRegular: number;
        fontWeightMedium: number;
    };
    components: {
        MuiAppBar: {
            defaultProps: {
                enableColorOnDark: boolean;
            };
            styleOverrides: {
                root: {
                    backgroundImage: string;
                };
            };
        };
        MuiPickersPopper: {
            styleOverrides: {
                root: {
                    zIndex: number;
                };
            };
        };
        MuiAutocomplete: {
            styleOverrides: {
                popper: {
                    zIndex: number;
                };
            };
        };
        MuiButtonBase: {
            defaultProps: {
                disableRipple: boolean;
            };
        };
        MuiButton: {
            defaultProps: {
                variant: string;
                color: string;
            };
            styleOverrides: {
                root: {
                    textTransform: string;
                };
                sizeMedium: {
                    borderRadius: number;
                    height: number;
                    minHeight: number;
                    maxHeight: number;
                };
                sizeSmall: {
                    borderRadius: string;
                };
                sizeLarge: {
                    borderRadius: string;
                };
                contained: {
                    boxShadow: string;
                    "&:hover, &:focus": {
                        boxShadow: string;
                    };
                };
            };
        };
        MuiButtonGroup: {
            defaultProps: {
                color: string;
            };
            styleOverrides: {
                contained: {
                    borderRadius: number;
                };
            };
        };
        MuiTab: {
            styleOverrides: {
                root: {
                    textTransform: string;
                };
            };
        };
        MuiDialog: {
            styleOverrides: {
                paper: {
                    borderRadius: number;
                };
            };
        };
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: string;
                };
                rounded: {
                    borderRadius: number;
                };
            };
        };
        MuiPopover: {
            styleOverrides: {
                paper: {
                    borderRadius: number;
                };
            };
        };
        MuiTextField: {
            defaultProps: {
                color: string;
            };
        };
        MuiInputLabel: {
            defaultProps: {
                color: string;
            };
        };
        MuiSelect: {
            defaultProps: {
                color: string;
            };
        };
        MuiOutlinedInput: {
            defaultProps: {
                color: string;
            };
        };
        MuiInputBase: {
            styleOverrides: {
                root: {
                    minHeight: number;
                    lineHeight: number;
                };
            };
        };
        MuiFilledInput: {
            styleOverrides: {
                root: {
                    borderRadius: number;
                    "&:before, &:after": {
                        display: string;
                    };
                };
            };
        };
        MuiSlider: {
            defaultProps: {
                color: string;
            };
        };
        MuiCheckbox: {
            defaultProps: {
                color: string;
            };
        };
        MuiRadio: {
            defaultProps: {
                color: string;
            };
        };
        MuiSwitch: {
            defaultProps: {
                color: string;
            };
        };
        MuiTypography: {
            variants: {
                props: {
                    color: string;
                };
                style: {
                    color: string;
                };
            }[];
        };
    };
};
/**
 * The mustHaveThemeOptions object defines the options that must be present in the MUI theme.
 */
export declare const mustHaveThemeOptions: {
    typography: {
        htmlFontSize: number;
        fontSize: number;
        body1: {
            fontSize: string;
        };
        body2: {
            fontSize: string;
        };
    };
};
/**
 * The defaultThemes object defines the default themes for the application.
 */
export declare const defaultThemes: {
    default: {
        palette: {
            mode: string;
            primary: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                A100: string;
                A200: string;
                A400: string;
                A700: string;
                contrastDefaultColor: string;
            };
            secondary: {
                light: "#29b6f6";
                main: "#039be5";
                dark: "#0288d1";
            };
            error: {
                50: "#ffebee";
                100: "#ffcdd2";
                200: "#ef9a9a";
                300: "#e57373";
                /**
                 * The getParsedQuerySettings function parses the query string to retrieve the default settings for the Fuse application.
                 * It returns a FuseSettingsConfigType object that can be used to configure the application.
                 */
                400: "#ef5350";
                500: "#f44336";
                600: "#e53935";
                700: "#d32f2f";
                800: "#c62828";
                900: "#b71c1c";
                A100: "#ff8a80";
                A200: "#ff5252";
                A400: "#ff1744";
                A700: "#d50000";
            };
        };
        status: {
            danger: string;
        };
    };
    defaultDark: {
        palette: {
            mode: string;
            primary: {
                50: string;
                100: string;
                200: string;
                300: string;
                400: string;
                500: string;
                600: string;
                700: string;
                800: string;
                900: string;
                A100: string;
                A200: string;
                A400: string;
                A700: string;
                contrastDefaultColor: string;
            };
            secondary: {
                light: "#29b6f6";
                main: "#039be5";
                dark: "#0288d1";
            };
            error: {
                50: "#ffebee";
                100: "#ffcdd2";
                200: "#ef9a9a";
                300: "#e57373";
                /**
                 * The getParsedQuerySettings function parses the query string to retrieve the default settings for the Fuse application.
                 * It returns a FuseSettingsConfigType object that can be used to configure the application.
                 */
                400: "#ef5350";
                500: "#f44336";
                600: "#e53935";
                700: "#d32f2f";
                800: "#c62828";
                900: "#b71c1c";
                A100: "#ff8a80";
                A200: "#ff5252";
                A400: "#ff1744";
                A700: "#d50000";
            };
        };
        status: {
            danger: string;
        };
    };
};
/**
 * The extendThemeWithMixins function extends the theme with mixins.
 */
export declare function extendThemeWithMixins(obj: ThemeOptions): {
    border: (width?: number) => {
        borderWidth: number;
        borderStyle: string;
        borderColor: string;
    };
    borderLeft: (width?: number) => {
        borderLeftWidth: number;
        borderStyle: string;
        borderColor: string;
    };
    borderRight: (width?: number) => {
        borderRightWidth: number;
        borderStyle: string;
        borderColor: string;
    };
    borderTop: (width?: number) => {
        borderTopWidth: number;
        borderStyle: string;
        borderColor: string;
    };
    borderBottom: (width?: number) => {
        borderBottomWidth: number;
        borderStyle: string;
        borderColor: string;
    };
};
