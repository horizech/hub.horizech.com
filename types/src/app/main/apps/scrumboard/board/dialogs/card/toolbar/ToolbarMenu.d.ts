/// <reference types="react" />
type ToolbarMenuProps = {
    state: null | HTMLButtonElement;
    onClose: () => void;
    children: React.ReactNode;
};
/**
 * The toolbar menu component.
 */
declare function ToolbarMenu(props: ToolbarMenuProps): import("react/jsx-runtime").JSX.Element;
export default ToolbarMenu;
