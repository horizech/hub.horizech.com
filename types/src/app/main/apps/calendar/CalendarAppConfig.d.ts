/**
 * The Calendar App Config.
 */
declare const CalendarAppConfig: {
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
export default CalendarAppConfig;
