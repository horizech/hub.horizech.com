import { Pathname } from "history";
import { FuseNavItemType } from "./store/FuseNavItemType";
/**
 * Determines whether a given URL is present in the parent's child list or not.
 */
declare const isUrlInChildren: (parent: FuseNavItemType, url: Pathname) => boolean;
export default isUrlInChildren;
