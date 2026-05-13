import { ReactNode } from 'react';
import { SwipeableDrawerProps } from '@mui/material/SwipeableDrawer/SwipeableDrawer';
/**
 * Props for the FusePageSimpleSidebar component.
 */
type FusePageSimpleSidebarProps = {
    open?: boolean;
    position?: SwipeableDrawerProps['anchor'];
    variant?: SwipeableDrawerProps['variant'];
    onClose?: () => void;
    children?: ReactNode;
};
/**
 * The FusePageSimpleSidebar component.
 */
declare const FusePageSimpleSidebar: import("react").ForwardRefExoticComponent<FusePageSimpleSidebarProps & import("react").RefAttributes<{
    toggleSidebar: (T: boolean) => void;
}>>;
export default FusePageSimpleSidebar;
