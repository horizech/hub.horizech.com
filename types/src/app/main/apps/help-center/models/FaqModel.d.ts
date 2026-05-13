import { PartialDeep } from 'type-fest';
import { Faq } from '../HelpCenterApi';
/**
 * Creates a new faq object with the specified data.
 */
declare const FaqModel: (data: PartialDeep<Faq>) => NonNullable<{
    id: string;
    categoryId: string;
    question: string;
    answer: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<Faq, {}>>;
export default FaqModel;
