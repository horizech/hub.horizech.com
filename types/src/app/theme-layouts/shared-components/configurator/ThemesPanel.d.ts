import { SwipeableHandlers } from "react-swipeable";
type ThemesPanelProps = {
    schemesHandlers: SwipeableHandlers;
    onClose: () => void;
    open: boolean;
};
declare function ThemesPanel(props: ThemesPanelProps): import("react/jsx-runtime").JSX.Element;
export default ThemesPanel;
