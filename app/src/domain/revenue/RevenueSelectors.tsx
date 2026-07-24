import {AppState} from "../../config/StoreConfiguration";
import {createSelector} from "reselect";

const local = (state: AppState) => state.revenue;

export const totalRevenueSelector = (state: AppState) => local(state).totalRevenue;
export const revenuePerMonthSelector = (state: AppState) => local(state).revenuePerMonth;

const mapToRevenuePerMonthGridData = (revenuePerMonth: number[]) => {
    let gridData: { x: number; y: number }[] = [];
    for (let x = 1; x <= revenuePerMonth.length; x++) {
        gridData.push({'x': x, 'y': revenuePerMonth[x]});
    }
    return gridData;
}
export const totalRevenueForSelectedProduct = createSelector([revenuePerMonthSelector], mapToRevenuePerMonthGridData);