import {serializable} from 'serializr';

export class Order {

    @serializable
    id: number;

    @serializable
    product_id: number;

    @serializable
    created_at: string;

    @serializable
    full_name: string;

    @serializable
    order_date: string;

    constructor(id: number, product_id: number, created_at: string, full_name: string, order_date: string) {
        this.id = id;
        this.product_id = product_id;
        this.created_at = created_at;
        this.full_name = full_name;
        this.order_date = order_date;
    }
}