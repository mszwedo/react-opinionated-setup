import {ActionReducerMapBuilder, createSlice} from '@reduxjs/toolkit';
import {fetchRevenueDataSuccess} from "./RevenueActions";

export interface RevenueState {
    totalRevenue: number;
    revenuePerMonth: number[];
}

const initialRevenueState = {
    totalRevenue: 0,
    revenuePerMonth: [],
}

const extraReducers = (builder: ActionReducerMapBuilder<RevenueState>) => {
    builder
        .addCase(fetchRevenueDataSuccess, (state, action) => {
            return {
                ...state,
                totalRevenue: action.payload.totalRevenue,
                revenuePerMonth: action.payload.revenuePerMonth
            };
        })
        .addDefaultCase(state => state);
};

const revenueSlice = createSlice({
    name: 'revenue',
    initialState: initialRevenueState,
    reducers: {},
    extraReducers
});

export default revenueSlice.reducer;