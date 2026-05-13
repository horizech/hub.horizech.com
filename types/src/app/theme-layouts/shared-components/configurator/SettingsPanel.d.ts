import { SwipeableHandlers } from "react-swipeable";
type SettingsPanelProps = {
    settingsHandlers: SwipeableHandlers;
    onClose: () => void;
    open: boolean;
};
declare function SettingsPanel(props: SettingsPanelProps): import("react/jsx-runtime").JSX.Element;
export default SettingsPanel;
