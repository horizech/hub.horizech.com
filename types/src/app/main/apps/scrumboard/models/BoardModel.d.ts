import { PartialDeep } from 'type-fest';
import { ScrumboardBoard, ScrumboardCard } from '../ScrumboardApi';
export type CardIdsType = ScrumboardCard['id'][];
/**
 * The board model.
 */
declare function BoardModel(data: PartialDeep<ScrumboardBoard>): ScrumboardBoard;
export default BoardModel;
