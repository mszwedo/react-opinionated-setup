import React, {useState, useCallback, useEffect} from 'react';
import {useDispatch, useSelector} from "react-redux";
import {AgGridReact} from "ag-grid-react";
import { Card } from 'antd';
import { RowSelectedEvent } from "ag-grid-community";
import Styles from './Products.module.css';
import * as ProductsActions from '../../domain/products/ProductsActions';
import {Product} from "../../domain/products/models/Product";
import * as ProductsSelectors from '../../domain/products/ProductsSelectors';
import {Input} from "antd";
import {SearchOutlined, CloseCircleOutlined} from '@ant-design/icons';

import 'ag-grid-community/dist/styles/ag-grid.css';
import 'ag-grid-community/dist/styles/ag-theme-alpine.css';

const Products = () => {

    const dispatch = useDispatch();
    const products: Product[] = useSelector(ProductsSelectors.filteredProductsSelector);
    const isLoading = useSelector(ProductsSelectors.productsAreLoadingSelector);
    const searchText = useSelector(ProductsSelectors.searchTextSelector);

    const [columnDefs] = useState([
        //Issue where sort icon is not showing on the table unless you click the header
        { field: 'title', width: 240, sortable: true },
        { field: 'listingType', headerName: 'Listing', width: 100, sortable: true },
        { field: 'price', width: 70, sortable: true },
    ]);

    useEffect(() => {
        //initial load of products
        dispatch(ProductsActions.fetchProducts());
    }, [dispatch]);

    const onRowClickedHandler = useCallback((event: RowSelectedEvent) => {
        //console.log('rowClicked', event.data.id)
        dispatch(ProductsActions.productSelected(event.data))
    }, [dispatch]);

    const onChangeHandler = useCallback((text: string) => {
        dispatch(ProductsActions.updateSearchText(text));
    }, [dispatch]);

    const onSearchClear = useCallback(() => {
        dispatch(ProductsActions.updateSearchText(""));
    }, [dispatch]);

    const getSearchBar = () => {
        const searchIcon = searchText ?
            <CloseCircleOutlined className={Styles.closeIcon} onClick={onSearchClear}/> :
            <SearchOutlined />;
        return (
            <div className={Styles.SearchContainer}>
            <Input
                type={"text"}
                placeholder={"Search Title or Listing"}
                className={Styles.search}
                suffix={searchIcon}
                value={searchText}
                onChange={(e) => onChangeHandler(e.target.value)}
            />
            </div>
        );
    };

    return (
        //Added a loading screen to the card for large datasets
        <Card title={"Products"} loading={isLoading} className={Styles.ProductsCard}>
            {getSearchBar()}
            {/*ag-grid is finicky sometimes so had to add inline styling which I usually try to avoid*/}
            <div className="ag-theme-alpine" style={{width: "100%", height: 643}}>
                <AgGridReact
                    rowData={products}
                    columnDefs={columnDefs}
                    rowSelection={'single'}
                    suppressCellSelection={true}
                    onRowClicked={onRowClickedHandler}
                />
            </div>
        </Card>
    );
};

export default Products