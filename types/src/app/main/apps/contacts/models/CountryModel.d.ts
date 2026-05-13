import { PartialDeep } from 'type-fest';
import { Country } from '../ContactsApi';
/**
 * The country model.
 */
declare const CountryModel: (data: PartialDeep<Country>) => NonNullable<{
    id: string;
    iso: string;
    name: string;
    code: string;
    flagImagePos: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<Country, {}>>;
export default CountryModel;
