import axios, { AxiosResponse } from "axios";
import {ProductData} from "./models/ProductData"

const PRODUCTS_URL = "http://localhost:5001/products";

export const fetchProducts = (): Promise<ProductData> => {
    return axios.get(PRODUCTS_URL).then((response: AxiosResponse<ProductData>): ProductData => {
        return response.data;
    });
};