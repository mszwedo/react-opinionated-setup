import {createAction} from "@reduxjs/toolkit";

export const FETCH_REVENUE_DATA = 'FETCH_REVENUE_DATA';
export const fetchRevenueData = createAction(FETCH_REVENUE_DATA);
export type FetchRevenueDataAction = ReturnType<typeof fetchRevenueData>;

export const FETCH_REVENUE_DATA_SUCCESS = 'FETCH_REVENUE_DATA_SUCCESS';
export const fetchRevenueDataSuccess = createAction(FETCH_REVENUE_DATA_SUCCESS, (totalRevenue: number, revenuePerMonth: number[]) => {
    return { payload: { totalRevenue, revenuePerMonth }}
});
export type FetchRevenueDataSuccessAction = ReturnType<typeof fetchRevenueDataSuccess>