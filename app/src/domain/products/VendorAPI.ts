import axios, { AxiosResponse } from "axios";
import {Vendor} from "./models/Vendor"

const VENDOR_URL = "http://localhost:5001/vendor/";

export const getVendor = (productID: number): Promise<Vendor> => {
    return axios.get(VENDOR_URL + productID).then((response: AxiosResponse<Vendor>): Vendor => {
        return response.data;
    });
};