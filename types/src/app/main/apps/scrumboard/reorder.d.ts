import { ScrumboardBoardList } from './ScrumboardApi';
declare const reorder: (list: string[], startIndex: DraggableLocation, endIndex: DraggableLocation) => string[];
export default reorder;
/**
 * Reorder Quote Map
 */
export declare const reorderQuoteMap: (lists: ScrumboardBoardList[], source: DropResult, destination: DropResult) => ScrumboardBoardList[];
