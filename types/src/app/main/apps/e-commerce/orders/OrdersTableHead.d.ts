import { MouseEvent } from "react";
type OrdersTableHeadProps = {
    onRequestSort: (event: MouseEvent<HTMLSpanElement>, property: string) => void;
    onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
    tableOrder: {
        direction: "asc" | "desc";
        id: string;
    };
    selectedOrderIds: string[];
    rowCount: number;
    onMenuItemClick: () => void;
};
/**
 * The orders table head.
 */
declare function OrdersTableHead(props: OrdersTableHeadProps): import("react/jsx-runtime").JSX.Element;
export default OrdersTableHead;
