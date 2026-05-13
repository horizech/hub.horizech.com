/**
 * The table data item type.
 */
export type TableDataItemType = {
    title?: string;
    monthlyPrice?: string;
    yearlyPrice?: string;
    buttonTitle?: string;
    isPopular?: boolean;
    features?: {
        unlimitedProjects: boolean;
        unlimitedStorage: boolean;
        customDomainSupport: boolean;
        dedicatedHardware: boolean;
    };
    payments?: {
        fraudAnalysis: boolean;
        rateForInHouse: string;
        rateForOther: string;
        additionalFees: string;
    };
    period?: "month" | "year";
};
type TablePricingTableProps = {
    period: TableDataItemType["period"];
};
/**
 * The pricing table.
 */
declare function TablePricingTable(props: TablePricingTableProps): import("react/jsx-runtime").JSX.Element;
export default TablePricingTable;
