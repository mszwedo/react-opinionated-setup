import 'jest';
import * as ProductsActions from "../ProductsActions";
import {Product} from "../models/Product";
import {FETCH_PRODUCTS_SUCCESS} from "../ProductsActions";

describe('ProductsActions test suite', () => {
    it('can dispatch a fetch products action', () => {
        const action = ProductsActions.fetchProducts();

        expect(action).toEqual({
            type: ProductsActions.FETCH_PRODUCTS
        })
    });

    it('can dispatch a fetch products success action', () => {
        const newProducts: Product[] = [new Product(1, 2, "2022-06-08", "title", "listing", 1000)];
        const action = ProductsActions.fetchProductsSuccess(newProducts);

        expect(action).toEqual({
            type: ProductsActions.FETCH_PRODUCTS_SUCCESS,
            payload: {products: newProducts}
        })
    });
});