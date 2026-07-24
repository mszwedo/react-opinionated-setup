import 'jest';
import * as ProductsSelectors from '../ProductsSelectors';
import {ProductsState} from '../ProductsReducer';
import {AppState} from '../../../config/StoreConfiguration';
import {Product} from "../models/Product";

describe('products selectors test suite', () => {

    const expectedProducts: Product[] = [new Product(1, 2, "2022-06-08", "title", "listing", 1000)]
    const expectedIsLoading = false;
    const productsState = {
        products: expectedProducts,
        isLoading: expectedIsLoading,
        selectedProduct: undefined,
        selectedVendor: undefined,
        ordersForProduct: [],
        searchText: ""
    } as ProductsState;
    const state = { products: productsState } as AppState;

    it('can select the products', () => {
        const result = ProductsSelectors.productsSelector(state);
        expect(result).toEqual(expectedProducts);
    });

    it('can select isLoading', () => {
        const result = ProductsSelectors.productsAreLoadingSelector(state);
        expect(result).toEqual(expectedIsLoading);
    });
});