import {serializable} from 'serializr';

export class Product {

    @serializable
    id: number;

    @serializable
    vendorID: number;

    @serializable
    created_at: string;

    @serializable
    title: string;

    @serializable
    listingType: string;

    @serializable
    price: number;

    constructor(id: number, vendorID: number, created_at: string, title: string, listingType: string, price: number) {
        this.id = id;
        this.vendorID = vendorID;
        this.created_at = created_at;
        this.title = title;
        this.listingType = listingType;
        this.price = price;
    }
}