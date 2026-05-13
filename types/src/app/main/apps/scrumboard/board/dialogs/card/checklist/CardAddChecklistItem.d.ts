import { ScrumboardCheckListItem } from "../../../../ScrumboardApi";
type CardAddChecklistItemProps = {
    name?: string;
    onListItemAdd: (item: ScrumboardCheckListItem) => void;
};
/**
 * The card add checklist item component.
 */
declare function CardAddChecklistItem(props: CardAddChecklistItemProps): import("react/jsx-runtime").JSX.Element;
export default CardAddChecklistItem;
