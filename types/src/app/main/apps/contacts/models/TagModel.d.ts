import { PartialDeep } from 'type-fest';
import { Tag } from '../ContactsApi';
/**
 * The tag model.
 */
declare const TagModel: (data: PartialDeep<Tag>) => NonNullable<{
    id: string;
    title: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<Tag, {}>>;
export default TagModel;
