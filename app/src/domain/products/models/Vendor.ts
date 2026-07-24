import {serializable} from 'serializr';

export class Vendor {

    @serializable
    id: number;

    @serializable
    name: string;

    @serializable
    created_at: string;

    constructor(id: number, name: string, created_at: string) {
        this.id = id;
        this.name = name;
        this.created_at = created_at;
    }
}