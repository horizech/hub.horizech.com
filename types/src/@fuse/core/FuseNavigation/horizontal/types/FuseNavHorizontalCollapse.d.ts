import { Location } from "history";
import { FuseNavItemComponentProps } from "../../FuseNavItem";
declare const NavHorizontalCollapse: (props: Omit<FuseNavItemComponentProps & {
    location: Location;
}, keyof import("src/@fuse/core/withRouter").WithRouterProps>) => import("react/jsx-runtime").JSX.Element;
export default NavHorizontalCollapse;
