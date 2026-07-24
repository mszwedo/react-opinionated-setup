import { applyMiddleware, createStore, combineReducers, Store } from '@reduxjs/toolkit';
import createSagaMiddleware, { SagaMiddleware } from 'redux-saga';
import rootSaga from "../domain/RootSaga";
import productsReducer, {ProductsState} from '../domain/products/ProductsReducer';
import revenueReducer, {RevenueState} from "../domain/revenue/RevenueReducer";

export interface AppState {
   products: ProductsState;
   revenue: RevenueState;
}

const reducer = combineReducers({ products: productsReducer, revenue: revenueReducer });

const sagaMiddleware: SagaMiddleware<Store<AppState>> = createSagaMiddleware();

const configureStore = (): Store<AppState> => {
   const store: Store<AppState> = createStore(
       reducer,
       applyMiddleware(sagaMiddleware)
   );

   sagaMiddleware.run(rootSaga);

   return store;
};

export default configureStore;