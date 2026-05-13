/// <reference types="react" />
import { EcommerceOrder } from '../../ECommerceApi';
type InvoiceTabProps = {
    order: EcommerceOrder;
};
/**
 * The invoice tab.
 */
declare function InvoiceTab(props: InvoiceTabProps): import("react/jsx-runtime").JSX.Element;
declare const _default: import("react").MemoExoticComponent<typeof InvoiceTab>;
export default _default;
