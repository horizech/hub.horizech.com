import { DraggableProvidedDragHandleProps } from "react-beautiful-dnd";
import { ScrumboardList } from "../../ScrumboardApi";
type BoardListHeaderProps = {
    list: ScrumboardList;
    boardId: string;
    cardIds: string[];
    handleProps: DraggableProvidedDragHandleProps | null | undefined;
    className?: string;
};
/**
 * The board list header component.
 */
declare function BoardListHeader(props: BoardListHeaderProps): import("react/jsx-runtime").JSX.Element;
export default BoardListHeader;
