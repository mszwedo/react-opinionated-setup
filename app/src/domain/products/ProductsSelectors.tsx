import {AppState} from "../../config/StoreConfiguration";
import {createSelector} from "reselect";
import {Product} from "./models/Product";
import {Order} from "./models/Order";

const local = (state: AppState) => state.products;

export const productsSelector = (state: AppState) => local(state).products;
export const productsAreLoadingSelector = (state: AppState) => local(state).isLoading;
export const selectedProductSelector = (state: AppState) => local(state).selectedProduct;
export const selectedVendorSelector = (state: AppState) => local(state).selectedVendor;
export const ordersForProductSelector = (state: AppState) => local(state).ordersForProduct;
export const searchTextSelector = (state: AppState) => local(state).searchText;

const filterProducts = (products: Product[], searchText: string) => {
    const text = searchText.toLowerCase();
    return products.filter(product => product.title.toLowerCase().includes(text) || product.listingType.toLowerCase().includes(text));
}
export const filteredProductsSelector = createSelector([productsSelector, searchTextSelector], filterProducts);

//Alternative grid data that I may not have to use
const createGridData = (products: Product[]) => {
    return products.map(p => {
        return {'title': p.title, 'listing': p.listingType, 'price': p.price}
    });
};
export const productsGridDataSelector = createSelector([productsSelector], createGridData);

const sumOrdersForProduct = (orders: Order[], selectedProduct: Product | undefined) => {
    return orders && selectedProduct ? orders.length * selectedProduct.price: 0;
};
export const totalRevenueForSelectedProduct = createSelector([ordersForProductSelector, selectedProductSelector], sumOrdersForProduct);