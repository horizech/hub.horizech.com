import { PartialDeep } from 'type-fest';
import { FaqCategory } from '../HelpCenterApi';
/**
 * Creates a new faq category object with the specified data.
 */
declare const FaqCategoryModel: (data: PartialDeep<FaqCategory>) => NonNullable<{
    id: string;
    slug: string;
    title: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<FaqCategory, {}>>;
export default FaqCategoryModel;
