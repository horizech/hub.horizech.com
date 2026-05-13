import { PartialDeep } from 'type-fest';
import { Label } from '../CalendarApi';
/**
 * The label model.
 */
declare function LabelModel(data?: PartialDeep<Label>): NonNullable<{
    id: string;
    title: string;
    color: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<Label, {}>>;
export default LabelModel;
