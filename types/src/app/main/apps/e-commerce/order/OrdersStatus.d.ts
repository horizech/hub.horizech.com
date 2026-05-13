import { EcommerceOrder } from '../ECommerceApi';
/**
 * The order statuses.
 */
export declare const orderStatuses: EcommerceOrder['status'];
/**
 * The orders status properties.
 */
type OrdersStatusProps = {
    name: string;
};
/**
 * The orders status component.
 */
declare function OrdersStatus(props: OrdersStatusProps): import("react/jsx-runtime").JSX.Element;
export default OrdersStatus;
