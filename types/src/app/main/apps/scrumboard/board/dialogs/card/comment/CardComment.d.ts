import { ScrumboardComment } from '../../../../ScrumboardApi';
type CardCommentProps = {
    onCommentAdd: (comment: ScrumboardComment) => void;
};
/**
 * The card comment component.
 */
declare function CardComment(props: CardCommentProps): import("react/jsx-runtime").JSX.Element;
export default CardComment;
