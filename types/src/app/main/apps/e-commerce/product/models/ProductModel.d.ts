import { PartialDeep } from 'type-fest';
import { EcommerceProduct } from '../../ECommerceApi';
/**
 * The product model.
 */
declare const ProductModel: (data: PartialDeep<EcommerceProduct>) => NonNullable<{
    id: string;
    name: string;
    handle: string;
    description: string;
    categories: any[];
    tags: any[];
    featuredImageId: string;
    images: any[];
    priceTaxExcl: number;
    priceTaxIncl: number;
    taxRate: number;
    comparedPrice: number;
    quantity: number;
    sku: string;
    width: string;
    height: string;
    depth: string;
    weight: string;
    extraShippingFee: number;
    price: string;
    active: boolean;
    image: string;
    total: string;
} & import("type-fest/source/partial-deep").PartialObjectDeep<EcommerceProduct, {}>>;
export default ProductModel;
