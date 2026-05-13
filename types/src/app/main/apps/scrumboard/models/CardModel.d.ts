import { PartialDeep } from 'type-fest';
import { ScrumboardCard } from '../ScrumboardApi';
/**
 * The card model.
 */
declare function CardModel(data: PartialDeep<ScrumboardCard>): ScrumboardCard;
export default CardModel;
