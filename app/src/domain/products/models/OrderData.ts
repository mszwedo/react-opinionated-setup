import { list, object, serializable } from 'serializr';
import {Order} from "./Order";

export class OrderData {

    @serializable(list(object(Order)))
    ordersForProduct: Order[];

    constructor(ordersForProduct: Order[]) {
        this.ordersForProduct = ordersForProduct;
    }
}