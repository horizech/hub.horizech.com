import { ScrumboardChecklist } from "../../../../ScrumboardApi";
type CheckListMenuProps = {
    name?: string;
    onAddCheckList: (checklist: ScrumboardChecklist) => void;
};
/**
 * The checklist menu component.
 */
declare function CheckListMenu(props: CheckListMenuProps): import("react/jsx-runtime").JSX.Element;
export default CheckListMenu;
