import { list, primitive, serializable } from 'serializr';

export class RevenueData {

    @serializable(list(primitive()))
    revenuePerMonth: number[];

    constructor(revenuePerMonth: number[]) {
        this.revenuePerMonth = revenuePerMonth;
    }
}