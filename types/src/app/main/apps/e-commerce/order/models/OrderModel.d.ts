import { PartialDeep } from 'type-fest';
import { EcommerceOrder } from '../../ECommerceApi';
/**
 * The order model.
 */
declare const OrderModel: (data: PartialDeep<EcommerceOrder>) => EcommerceOrder;
export default OrderModel;
