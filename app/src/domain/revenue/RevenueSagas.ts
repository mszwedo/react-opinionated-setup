import {call, put, takeLatest} from "redux-saga/effects";
import * as RevenueActions from "./RevenueActions";
import * as RevenueAPI from "./RevenueAPI";

function* watchFetchRevenueData() {
    yield takeLatest(RevenueActions.fetchRevenueData, fetchRevenueData);
}

function* fetchRevenueData() {
    const totalRevenue: number = yield call(RevenueAPI.fetchTotalRevenue);
    const revenuePerMonth: number[] = yield call(RevenueAPI.fetchRevenuePerMonth);
    yield put(RevenueActions.fetchRevenueDataSuccess(totalRevenue, revenuePerMonth));
}

export default [
    watchFetchRevenueData(),
];
