import {call, put, takeLatest} from "redux-saga/effects";
import * as ProductsActions from "./ProductsActions";
import * as ProductsAPI from "./ProductsAPI";
import * as VendorAPI from "./VendorAPI";
import * as OrderAPI from "./OrderAPI";
import {Product} from "./models/Product";
import {Vendor} from "./models/Vendor";
import {Order} from "./models/Order";

function* watchFetchProducts() {
    yield takeLatest(ProductsActions.fetchProducts, fetchProducts);
}

function* fetchProducts() {
    const products: Product[] = yield call(ProductsAPI.fetchProducts);
    if (products) {
        yield put(ProductsActions.fetchProductsSuccess(products))
    }
    //Could handle error cases here when no products or an error is returned
}

function* watchProductSelected() {
    yield takeLatest(ProductsActions.PRODUCT_SELECTED, productSelected);
}

function* productSelected(action: ProductsActions.ProductSelectedAction) {
    const vendor: Vendor = yield call(VendorAPI.getVendor, action.payload.selectedProduct.vendorID);
    const ordersForProduct: Order[] = yield call(OrderAPI.getOrders, action.payload.selectedProduct.id);
    yield put(ProductsActions.productSelectedSuccessful(action.payload.selectedProduct, vendor, ordersForProduct))
}

export default [
  watchFetchProducts(),
  watchProductSelected()
];