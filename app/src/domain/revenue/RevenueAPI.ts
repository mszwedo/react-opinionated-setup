import axios, { AxiosResponse } from "axios";
import {RevenueData} from "./models/RevenueData";

const REVENUE_URL = "http://localhost:5001";

export const fetchTotalRevenue = (): Promise<number> => {
    return axios.get(REVENUE_URL + "/totalrevenue").then((response: AxiosResponse<number>): number => {
        return response.data;
    });
};

export const fetchRevenuePerMonth = (): Promise<RevenueData> => {
    return axios.get(REVENUE_URL + "/revenuepermonth").then((response: AxiosResponse<RevenueData>): RevenueData => {
        return response.data;
    });
};