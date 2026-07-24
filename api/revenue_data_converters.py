
def convertStringDateToMonth(stringDate):
    return int(stringDate[5:7])


def totalRevenuePerMonth(datePriceArray):
    MONTHS_IN_YEAR = 12
    totals = [0] * MONTHS_IN_YEAR
    for row in datePriceArray:
        # get the month part of the order_date string and convert to an int
        month = convertStringDateToMonth(row[0])
        totals[month-1] += row[1]
    return totals