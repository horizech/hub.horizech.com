import { PartialDeep } from "type-fest";
import { FuseNavItemType } from "../store/FuseNavItemType";
/**
 *  FuseNavItemModel
 *  Constructs a navigation item based on FuseNavItemType
 */
declare function FuseNavItemModel(data?: PartialDeep<FuseNavItemType>): NonNullable<{
    id: string;
    title: string;
    translate: string;
    auth: any;
    subtitle: string;
    icon: string;
    iconClass: string;
    url: string;
    target: string;
    type: string;
    sx: {};
    disabled: boolean;
    active: boolean;
    exact: boolean;
    end: boolean;
    badge: any;
    children: any[];
} & import("type-fest/source/partial-deep").PartialObjectDeep<FuseNavItemType, {}>>;
export default FuseNavItemModel;
