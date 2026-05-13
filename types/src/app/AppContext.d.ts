/// <reference types="react" />
import { RouteObject } from 'react-router/dist/lib/context';
/**
 * The type of the AppContext value.
 */
export type AppContextType = {
    /**
     * The routes to be used in the app.
     */
    routes: RouteObject[];
};
/**
 * The AppContext object.
 */
declare const AppContext: import("react").Context<AppContextType>;
export default AppContext;
