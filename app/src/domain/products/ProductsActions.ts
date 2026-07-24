import {createAction} from "@reduxjs/toolkit";
import {Product} from './models/Product';
import {Vendor} from './models/Vendor';
import {Order} from './models/Order';

export const FETCH_PRODUCTS = 'FETCH_PRODUCTS';
export const fetchProducts = createAction(FETCH_PRODUCTS);
export type FetchProductsAction = ReturnType<typeof fetchProducts>;

export const FETCH_PRODUCTS_SUCCESS = 'FETCH_PRODUCTS_SUCCESS';
export const fetchProductsSuccess = createAction(FETCH_PRODUCTS_SUCCESS, (newProducts: Product[]) => {
    return { payload: { products: newProducts }}
});
export type FetchProductsSuccessAction = ReturnType<typeof fetchProductsSuccess>

export const PRODUCT_SELECTED = 'PRODUCT_SELECTED';
export const productSelected = createAction(PRODUCT_SELECTED, (selectedProduct: Product) => {
   return { payload: { selectedProduct }}
});
export type ProductSelectedAction = ReturnType<typeof productSelected>;

export const PRODUCT_SELECTED_SUCCESSFUL = 'PRODUCT_SELECTED_SUCCESSFUL';
export const productSelectedSuccessful = createAction(PRODUCT_SELECTED_SUCCESSFUL, (selectedProduct: Product, vendor: Vendor, ordersForProduct: Order[]) => {
    return { payload: {selectedProduct, vendor, ordersForProduct}};
});
export type ProductSelectedSuccessfulAction = ReturnType<typeof productSelectedSuccessful>;

export const UPDATE_SEARCH_TEXT = "UPDATE_SEARCH_TEXT";
export const updateSearchText = createAction(UPDATE_SEARCH_TEXT, (text: string) => {
    return {payload: {text: text}};
});
export type UpdateSearchTextAction = ReturnType<typeof updateSearchText>;