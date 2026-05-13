import { PartialDeep } from 'type-fest';
import { Guide } from '../HelpCenterApi';
/**
 * Creates a new guide object with the specified data.
 */
declare const GuideModel: (data: PartialDeep<Guide>) => NonNullable<{
    id: string;
    categoryId: string;
    slug: string;
    title: string;
    subtitle: string;
    content: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<Guide, {}>>;
export default GuideModel;
