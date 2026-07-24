import pytest
from .. import revenue_data_converters

#Ran out of time to get this working

def test_totalRevenuePerMonth():
    assert totalRevenuePerMonth([]) == [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],                                        "array should always be initialized to zero"
    assert totalRevenuePerMonth([{'2022-01-08', 10},{'2022-01-08', 15}]) == [25, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],  "sums the price correctly"
    assert totalRevenuePerMonth([{'2022-03-08', 10},{'2022-03-08', 15}]) == [0, 0, 25, 0, 0, 0, 0, 0, 0, 0, 0, 0],  "places the sum at the correct index"