import { ScrumboardCheckListItem } from "../../../../ScrumboardApi";
type CardChecklistItemProps = {
    item: ScrumboardCheckListItem;
    onListItemChange: (item: ScrumboardCheckListItem, index: number) => void;
    index: number;
    onListItemRemove: () => void;
};
/**
 * The card checklist item component.
 */
declare function CardChecklistItem(props: CardChecklistItemProps): import("react/jsx-runtime").JSX.Element;
export default CardChecklistItem;
