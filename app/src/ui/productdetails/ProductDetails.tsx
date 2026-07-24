import React, {useState} from 'react';
import {useSelector} from "react-redux";
import { Card } from 'antd';
import * as ProductsSelectors from '../../domain/products/ProductsSelectors';
import Styles from './ProductDetails.module.css'

import 'ag-grid-community/dist/styles/ag-grid.css';
import 'ag-grid-community/dist/styles/ag-theme-alpine.css';
import {AgGridReact} from "ag-grid-react";

const ProductDetails = () => {

    const selectedProduct = useSelector(ProductsSelectors.selectedProductSelector);
    const vendor = useSelector(ProductsSelectors.selectedVendorSelector);
    const orders = useSelector(ProductsSelectors.ordersForProductSelector);
    const totalRevenueForSelectedProduct = useSelector(ProductsSelectors.totalRevenueForSelectedProduct);

    const [columnDefs] = useState([
        //Issue where sort icon is not showing on the table unless you click the header
        { field: 'full_name', headerName: 'Name', width: 225, sortable: true },
        { field: 'order_date', headerName: 'Order Date', width: 120, sortable: true },
    ]);

    return (
        <Card title={"Product Details"} className={Styles.ProductDetailsCard}>
            <div className={Styles.ProductDetailsCardBody}>
                <div className={Styles.DetailsLeft}>
                    <div className={Styles.Details}><b>Name: </b>{selectedProduct ? selectedProduct.title : ""}</div>
                    <div className={Styles.Details}><b>Vendor: </b>{vendor ? vendor.name : ""}</div>
                    <div className={Styles.Details}><b>Created At: </b>{selectedProduct ? selectedProduct.created_at : ""}</div>
                    <div className={Styles.Details}><b>Number of Orders: </b>{selectedProduct ? orders.length: ""}</div>
                    <div className={Styles.Details}><b>Total Revenue from Orders: </b>{selectedProduct ? totalRevenueForSelectedProduct : ""}</div>
                </div>
                <div className={Styles.DetailsRight}>
                    <div className="ag-theme-alpine" style={{width: "100%", height: 220}}>
                        <AgGridReact
                            rowData={orders}
                            columnDefs={columnDefs}
                            rowSelection={'single'}
                            suppressCellSelection={true}
                        />
                    </div>
                </div>
            </div>
        </Card>
    );
}

export default ProductDetails;