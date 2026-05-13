import { ReactNode } from 'react';
import { SwipeableDrawerProps } from '@mui/material/SwipeableDrawer/SwipeableDrawer';
/**
 * Props for the FusePageCardedSidebar component.
 */
type FusePageCardedSidebarProps = {
    open?: boolean;
    position?: SwipeableDrawerProps['anchor'];
    variant?: SwipeableDrawerProps['variant'];
    onClose?: () => void;
    children?: ReactNode;
};
/**
 * The FusePageCardedSidebar component is a sidebar for the FusePageCarded component.
 */
declare const FusePageCardedSidebar: import("react").ForwardRefExoticComponent<FusePageCardedSidebarProps & import("react").RefAttributes<{
    toggleSidebar: (T: boolean) => void;
}>>;
export default FusePageCardedSidebar;
