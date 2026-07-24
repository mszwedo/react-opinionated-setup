import { list, object, serializable } from 'serializr';
import {Product} from "./Product";

export class ProductData {

    @serializable(list(object(Product)))
    products: Product[];

    constructor(products: Product[]) {
        this.products = products;
    }
}