import { ScrumboardChecklist } from "../../../../ScrumboardApi";
type CardChecklistProps = {
    onCheckListChange: (checklist: ScrumboardChecklist, index: number) => void;
    checklist: ScrumboardChecklist;
    index: number;
    onRemoveCheckList: () => void;
};
/**
 * The card checklist component.
 */
declare function CardChecklist(props: CardChecklistProps): import("react/jsx-runtime").JSX.Element;
export default CardChecklist;
