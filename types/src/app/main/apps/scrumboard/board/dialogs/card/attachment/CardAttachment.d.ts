import { ScrumboardAttachment, ScrumboardCard } from "../../../../ScrumboardApi";
type CardAttachmentProps = {
    item: ScrumboardAttachment;
    card: ScrumboardCard;
    makeCover: (id: string) => void;
    removeCover: () => void;
    removeAttachment: (id: string) => void;
};
/**
 * The card attachment component.
 */
declare function CardAttachment(props: CardAttachmentProps): import("react/jsx-runtime").JSX.Element;
export default CardAttachment;
