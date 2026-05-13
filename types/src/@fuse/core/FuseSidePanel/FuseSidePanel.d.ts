import { ReactNode } from "react";
type FuseSidePanelProps = {
    position?: "left";
    opened?: true;
    className?: string;
    children?: ReactNode;
};
/**
 * The FuseSidePanel component is responsible for rendering a side panel that can be opened and closed.
 * It uses various MUI components to render the panel and its contents.
 * The component is memoized to prevent unnecessary re-renders.
 */
declare function FuseSidePanel(props: FuseSidePanelProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof FuseSidePanel>;
export default _default;
