import axios, { AxiosResponse } from "axios";
import {OrderData} from "./models/OrderData"

const ORDERS_URL = "http://localhost:5001/orders/";

export const getOrders = (productID: number): Promise<OrderData> => {
    return axios.get(ORDERS_URL + productID).then((response: AxiosResponse<OrderData>): OrderData => {
        return response.data;
    });
};