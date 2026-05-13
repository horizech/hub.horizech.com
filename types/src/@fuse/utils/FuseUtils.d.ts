import { FuseSettingsConfigType } from "src/@fuse/core/FuseSettings/FuseSettings";
import { RouteObject } from "react-router-dom";
import EventEmitter from "./EventEmitter";
type TreeNode = {
    id: string;
    children?: TreeNode[];
};
/**
 * The FuseRouteItemType type is a custom type that extends the RouteObject type from react-router-dom.
 * It adds an optional auth property and an optional settings property.
 */
export type FuseRouteItemType = RouteObject & {
    auth?: string[] | [];
    settings?: unknown;
    allowAnonymous?: boolean;
};
/**
 * The FuseRoutesType type is a custom type that is an array of FuseRouteItemType objects.
 */
export type FuseRoutesType = FuseRouteItemType[];
/**
 * The FuseRouteConfigType type is a custom type that defines the configuration for a set of routes.
 * It includes an optional routes property, an optional settings property, and an optional auth property.
 */
export type FuseRouteConfigType = {
    routes: FuseRoutesType;
    settings?: unknown;
    auth?: string[] | [];
};
/**
 * The FuseRouteConfigsType type is a custom type that is an array of FuseRouteConfigType objects.
 */
export type FuseRouteConfigsType = FuseRouteConfigType[] | [];
/**
 * The hueTypes type is a custom type that defines the possible values for a hue.
 */
type hueTypes = "50" | "100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900" | "A100" | "A200" | "A400" | "A700";
/**
 * The FuseUtils class provides utility functions for the Fuse project.
 */
declare class FuseUtils {
    /**
     * The filterArrayByString function filters an array of objects by a search string.
     * It takes in an array of objects and a search string as parameters and returns a filtered array of objects.
     *
     */
    static filterArrayByString<T>(mainArr: T[], searchText: string): T[];
    static filterArrayByString2<T>(mainArr: T[], searchText: string): T[];
    /**
     * The searchInObj function searches an object for a given search string.
     * It takes in an object and a search string as parameters and returns a boolean indicating whether the search string was found in the object.
     *
     */
    static searchInObj(itemObj: unknown, searchText: string): boolean;
    /**
     * The searchInArray function searches an array for a given search string.
     * It takes in an array and a search string as parameters and returns a boolean indicating whether the search string was found in the array.
     *
     */
    static searchInArray(arr: unknown[], searchText: string): boolean;
    /**
     * The searchInString function searches a string for a given search string.
     * It takes in a string and a search string as parameters and returns a boolean indicating whether the search string was found in the string.
     *
     */
    static searchInString(value: string, searchText: string): boolean;
    /**
     * The generateGUID function generates a globally unique identifier.
     * It returns a string representing the GUID.
     *
     */
    static generateGUID(): string;
    /**
     * The toggleInArray function toggles an item in an array.
     */
    static toggleInArray(item: unknown, array: unknown[]): void;
    /**
     * The handleize function converts a string to a handle.
     */
    static handleize(text: string): string;
    /**
     * The setRoutes function sets the routes for the Fuse project.
     */
    static setRoutes(config: FuseRouteConfigType, defaultAuth?: FuseSettingsConfigType["defaultAuth"]): FuseRouteItemType[];
    /**
     * The generateRoutesFromConfigs function generates routes from a set of route configurations.
     * It takes in an array of route configurations as a parameter and returns an array of routes.
     *
     */
    static generateRoutesFromConfigs(configs: FuseRouteConfigsType, defaultAuth: FuseSettingsConfigType["defaultAuth"]): FuseRouteItemType[];
    /**
     * The findById function finds an object by its id.
     */
    static findById(tree: TreeNode[], idToFind: string): TreeNode | undefined;
    /**
     * The randomMatColor function generates a random material color.
     */
    static randomMatColor(hue?: hueTypes): string;
    /**
     * The findNavItemById function finds a navigation item by its id.
     */
    static difference(object: Record<string, unknown>, base: Record<string, unknown>): Record<string, unknown>;
    /**
     * The EventEmitter class is a custom implementation of an event emitter.
     * It provides methods for registering and emitting events.
     */
    static EventEmitter: typeof EventEmitter;
    /**
     * The hasPermission function checks if a user has permission to access a resource.
     */
    static hasPermission(authArr: string[] | string | undefined, userRole: any): boolean;
    /**
     * The filterArrayByString function filters an array of objects by a search string.
     */
    static filterRecursive(data: [] | null, predicate: (arg0: unknown) => boolean): unknown[];
}
export default FuseUtils;
