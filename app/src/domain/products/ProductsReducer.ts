import {ActionReducerMapBuilder, createSlice} from '@reduxjs/toolkit';
import {Product} from './models/Product';
import {Vendor} from './models/Vendor';
import {Order} from './models/Order'
import {fetchProductsSuccess, productSelectedSuccessful, updateSearchText} from "./ProductsActions";

export interface ProductsState {
    products: Product[];
    isLoading: boolean;
    selectedProduct?: Product;
    selectedVendor?: Vendor;
    ordersForProduct: Order[];
    searchText: string;
}

const initialProductsState = {
    products: [],
    isLoading: true,
    selectedProduct: undefined,
    selectedVendor: undefined,
    ordersForProduct: [],
    searchText: ""
}

const extraReducers = (builder: ActionReducerMapBuilder<ProductsState>) => {
    builder
        .addCase(fetchProductsSuccess, (state, action) => {
            return { ...state, products: action.payload.products, isLoading: false };
        })
        .addCase(productSelectedSuccessful, (state, action) => {
            return {
                ...state,
                selectedProduct: action.payload.selectedProduct,
                selectedVendor: action.payload.vendor,
                ordersForProduct: action.payload.ordersForProduct
            };
        })
        .addCase(updateSearchText, (state, action) => {
            return { ...state, searchText: action.payload.text };
        })
        .addDefaultCase(state => state);
};

const productSlice = createSlice({
    name: 'products',
    initialState: initialProductsState,
    reducers: {},
    extraReducers
});

export default productSlice.reducer;