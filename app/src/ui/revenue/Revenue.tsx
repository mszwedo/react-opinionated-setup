import React, {useEffect} from 'react';
import {useDispatch, useSelector} from "react-redux";
import { Card } from 'antd';
import * as RevenueSelectors from "../../domain/revenue/RevenueSelectors";
import * as RevenueActions from "../../domain/revenue/RevenueActions";
import { VictoryChart, VictoryLine, VictoryTheme, VictoryAxis, VictoryLabel } from "victory";
import Styles from "../products/Products.module.css";

import 'ag-grid-community/dist/styles/ag-grid.css';
import 'ag-grid-community/dist/styles/ag-theme-alpine.css';

const Revenue = () => {

    const dispatch = useDispatch();
    const totalRevenue = useSelector(RevenueSelectors.totalRevenueSelector);
    const revenuePerMonthGridData = useSelector(RevenueSelectors.revenuePerMonthSelector);

    let title = <div><b>Total Revenue: </b>{totalRevenue}</div>;

    useEffect(() => {
        //initial load of revenue data
        dispatch(RevenueActions.fetchRevenueData());
    }, [dispatch]);

    //Was having an issue with the title of the Chart and the sizing of the line graph not staying inside of the Card
    //Ran out of time to figure it out but wanted to have a title that read "Revenue Per Month"
    return (
        <Card title={title} className={Styles.RevenueCard} bodyStyle={{paddingBottom: "0", paddingTop: "0"}}>
            <div className={Styles.ChartContainer}>
                <VictoryChart height={220} width={650} theme={VictoryTheme.material}>
                    <VictoryLine
                        height={200}
                        style={{
                            data: { stroke: "#455a64" }, //#455a64 , //#1839a5
                            parent: { border: "1px solid #ccc"}
                        }}
                        animate={{
                            duration: 3000,
                            onLoad: { duration: 3000 }
                        }}
                        //Just need to get the month from the order date use the month as the key to a map, sum the
                        //price of the order as the value of the map. Need to initialize 1-12 in the map with zero as
                        //data might not come from the backend for each month. Then convert map to x,y dataset below
                        // data={[
                        //     { x: 1, y: 2 },
                        //     { x: 2, y: 3 },
                        //     { x: 3, y: 5 },
                        //     { x: 4, y: 4 },
                        //     { x: 5, y: 7 },
                        //     { x: 6, y: 8 },
                        //     { x: 7, y: 4 },
                        //     { x: 8, y: 2 },
                        //     { x: 9, y: 5 },
                        //     { x: 10, y: 7 },
                        //     { x: 11, y: 6 },
                        //     { x: 12, y: 7 },
                        // ]}
                        data={revenuePerMonthGridData}
                    />
                    <VictoryAxis
                        // tickValues specifies both the number of ticks and where
                        // they are placed on the axis
                        tickValues={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]}
                        tickFormat={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"]}
                        //label={"Months"}
                    />

                    <VictoryAxis
                        dependentAxis
                        // tickFormat specifies how ticks should be displayed
                        tickFormat={(x) => (`$${x/1000}k`)}
                        //label={"Revenue"}
                    />
                </VictoryChart>
            </div>
        </Card>
    );
}

export default Revenue;