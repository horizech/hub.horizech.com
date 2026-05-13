import { NavLinkProps } from 'react-router-dom';
import { CSSProperties, ReactNode } from 'react';
export type NavLinkAdapterPropsType = NavLinkProps & {
    activeClassName?: string;
    activeStyle?: CSSProperties;
    children?: ReactNode;
};
/**
 * The NavLinkAdapter component is a wrapper around the React Router NavLink component.
 * It adds the ability to navigate programmatically using the useNavigate hook.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare const NavLinkAdapter: import("react").ForwardRefExoticComponent<NavLinkProps & {
    activeClassName?: string;
    activeStyle?: CSSProperties;
    children?: ReactNode;
} & import("react").RefAttributes<HTMLAnchorElement>>;
export default NavLinkAdapter;
