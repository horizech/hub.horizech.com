import { FuseNavigationProps } from "../../FuseNavigation";
import { FuseNavItemComponentProps } from "../../FuseNavItem";
export type FuseNavVerticalTabProps = Omit<FuseNavigationProps, "navigation"> & FuseNavItemComponentProps;
/**
 *  The `FuseNavVerticalTab` component renders vertical navigation item with an adaptable
 *  layout to be used within the `FuseNavigation`. It only supports the `type`s of 'item',
 *  'selection' and 'divider'
 * */
declare function FuseNavVerticalTab(props: FuseNavVerticalTabProps): import("react/jsx-runtime").JSX.Element;
declare const NavVerticalTab: typeof FuseNavVerticalTab;
export default NavVerticalTab;
