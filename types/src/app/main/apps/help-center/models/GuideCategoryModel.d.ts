import { PartialDeep } from 'type-fest';
import { GuideCategory } from '../HelpCenterApi';
/**
 * Creates a new guide category object with the specified data.
 */
declare const GuideCategoryModel: (data: PartialDeep<GuideCategory>) => NonNullable<{
    id: string;
    slug: string;
    title: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<GuideCategory, {}>>;
export default GuideCategoryModel;
