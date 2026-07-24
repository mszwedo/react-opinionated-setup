import {all} from "redux-saga/effects";
import ProductsSagas from "./products/ProductsSagas";
import RevenueSagas from "./revenue/RevenueSagas";

export default function* rootSaga() {
    yield all([
        ...ProductsSagas,
        ...RevenueSagas
    ])
}