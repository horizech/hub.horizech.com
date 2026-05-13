import { FuseFlatNavItemType, FuseNavItemType } from "src/@fuse/core/FuseNavigation/store/FuseNavItemType";
import { PartialDeep } from "type-fest";
declare class FuseNavigationHelper {
    static selectById(nav: FuseNavItemType[], id: string): FuseNavItemType | undefined;
    static appendNavItem(nav: FuseNavItemType[], item: FuseNavItemType, parentId?: string | null): FuseNavItemType[];
    static prependNavItem(nav: FuseNavItemType[], item: FuseNavItemType, parentId?: string | null): FuseNavItemType[];
    static filterNavigationByPermission(nav: FuseNavItemType[], userRole: any): FuseNavItemType[];
    /**
     * The removeNavItem function removes a navigation item by its ID.
     */
    static removeNavItem(nav: FuseNavItemType[], id: string): FuseNavItemType[];
    static removeAllNavItems(nav: any): any;
    /**
     * The updateNavItem function updates a navigation item by its ID with new data.
     */
    static updateNavItem(nav: FuseNavItemType[], id: string, item: PartialDeep<FuseNavItemType>): FuseNavItemType[];
    /**
     *  Convert to flat navigation
     */
    static getFlatNavigation(navigationItems?: FuseNavItemType[], flatNavigation?: any[]): [] | FuseNavItemType[];
    static hasPermission(authArr: string[] | string | undefined, userRole: any): boolean;
    static flattenNavigation(navigation: FuseNavItemType[], parentOrder?: string): FuseFlatNavItemType[];
    static unflattenNavigation(navigation: FuseFlatNavItemType[]): FuseNavItemType[];
}
export default FuseNavigationHelper;
