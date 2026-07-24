from nimoy.specification import Specification
from .. import revenue_data_converters

#Ran out of time to get this working

class RevenueDataConverterSpec(Specification):

    def dateStringsAreCorrectlyConvertedToAMonthInteger(self):

        with expect:
            convertStringDateToMonth(stringDate) == expectedMonth

        with where:
            stringDate   | expectedMonth | scenario
            "2022-11-01" | 11            | "basic date"
            "2022-06-08" | 6             | "leading zero month date"
            "2022-02-10" | 2             | "another date"