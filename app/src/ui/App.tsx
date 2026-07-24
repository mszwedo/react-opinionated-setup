import React from "react";
import Header from './Header';
import Products from './products/Products';
import Revenue from './revenue/Revenue';
import ProductDetails from './productdetails/ProductDetails'
import Styles from './App.module.css';

const App = () => {
    return (
        <div>
            <Header />
            <div className={Styles.MainContent}>
                <Products />
                <div className={Styles.RightContent}>
                    <Revenue />
                    <ProductDetails />
                </div>
            </div>
        </div>
    );
}

export default App;
