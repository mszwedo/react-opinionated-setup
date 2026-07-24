import 'jest';
import productsReducer, {ProductsState} from "../ProductsReducer";
import * as ProductsActions from "../ProductsActions";
import {Product} from "../models/Product";

describe('ProductsReducer test suite', () => {

    it('can properly reduce fetch products success action', () => {
        const initialState = {
            products: [],
            isLoading: true,
            selectedProduct: undefined,
            selectedVendor: undefined,
            ordersForProduct: [],
            searchText: ""
        } as ProductsState;
        const newProducts: Product[] = [new Product(1, 2, "2022-06-08", "title", "listing", 1000)]
        const action = ProductsActions.fetchProductsSuccess(newProducts);
        const newState = productsReducer(initialState, action);

        expect(newState).toEqual({
            products: newProducts,
            isLoading: false,
            selectedProduct: undefined,
            selectedVendor: undefined,
            ordersForProduct: [],
            searchText: ""
        });
    });
});