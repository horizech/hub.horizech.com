import { DataUtils } from "./dataUtils";
export interface HWSUtilsInterface {
    Data: typeof DataUtils;
}
declare class HWSUtils implements HWSUtilsInterface {
    Data: {
        EncodeData: (data: any, attributessArr: any, selectableElements?: any[]) => {};
        EncodeAttribute: (attributeName: any, value: any, attributesArr: any) => any;
        DecodeData: (data: any, attributesArr: any) => {};
        IsAttributeAudit: (attribute: any) => boolean;
        GetInputWidth: (attribute: any) => " col-md-4" | " col-md-12" | " col-md-8";
        GetInputDefaultValue: (attribute: any) => false | 0 | "";
        GetDesignAttributes: () => ({
            Name: string;
            Datatype: string;
            IsRequired: boolean;
            I18n: string;
            VisibilityDependency?: undefined;
            RequiredDependency?: undefined;
        } | {
            Name: string;
            Datatype: string;
            VisibilityDependency: {
                name: string;
                values: boolean[];
            };
            RequiredDependency: {
                name: string;
                values: boolean[];
            };
            IsRequired: boolean;
            I18n: string;
        })[];
        Datatypes: {
            Integer: number;
            UniqueIdentifier: number;
            IntegerArray: number;
            Decimal: number;
            Float: number;
            Boolean: number;
            BooleanArray: number;
            DateTime: number;
            Json: number;
            JsonArray: number;
            Money: number;
            ShortText: number;
            LongText: number;
            Image: number;
        };
        DatatypesOptions: {
            label: string;
            value: number;
        }[];
        FormDatatypesOptions: {
            label: string;
            value: number;
        }[];
        Resolve: (data: any, context: any, schema: any) => Promise<{
            values: {};
            errors: {};
        }>;
        GenerateSchema: (attributes: any[]) => import("zod").ZodRawShape;
        UniqueItemsFilter: (value: any, index: any, self: any) => boolean;
        IsSameOrigin: (url: any) => boolean;
        RemoveOrigin: (url: any) => any;
        RemoveNullOrEmptyKeys: (result: any) => {};
        isValidJSON: (value: any) => boolean;
    };
    private static instance;
    private constructor();
    static getInstance(): HWSUtils;
}
export default HWSUtils;
