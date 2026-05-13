import "perfect-scrollbar/css/perfect-scrollbar.css";
import React, { ReactNode } from "react";
type FuseScrollbarsProps = {
    id?: string;
    className?: string;
    children: ReactNode;
    enable?: boolean;
    scrollToTopOnChildChange?: () => void;
    scrollToTopOnRouteChange?: () => void;
    option?: {
        wheelPropagation?: boolean;
        suppressScrollX?: boolean;
    };
};
/**
 * FuseScrollbars Component for app-level scrollbar
 * Unlike normal scrollbars, this component supports mobile device as well
 */
declare const FuseScrollbars: React.ForwardRefExoticComponent<FuseScrollbarsProps & React.RefAttributes<HTMLDivElement>>;
export default FuseScrollbars;
