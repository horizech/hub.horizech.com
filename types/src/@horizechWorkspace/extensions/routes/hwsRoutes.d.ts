import { RouteObject } from "react-router-dom";
import { FuseRouteConfigType } from "src/@fuse/utils/FuseUtils";
export interface HWSRoutesInterface {
    registerRoute: (routeConfig: FuseRouteConfigType) => void;
    getRoutes: () => RouteObject[];
    subscribe: (listener: () => void) => () => void;
}
type Listener = () => void;
declare class HWSRoutes {
    private static instance;
    private dynamicRouteConfigs;
    private listeners;
    private baseStaticRoutes;
    private constructor();
    static getInstance(): HWSRoutes;
    registerRoute(routeConfig: FuseRouteConfigType): void;
    getRoutes(): RouteObject[];
    subscribe(listener: Listener): () => void;
    private notifyListeners;
}
export default HWSRoutes;
