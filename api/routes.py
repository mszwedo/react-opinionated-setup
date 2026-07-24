import sqlite3
from config import app
from flask import Flask, jsonify
import revenue_data_converters

@app.route('/canary', methods=['GET'])
def canary():
    return "Welcome to the React Opinionated Setup Project API!"

#Ran out of time to find a better way to handle all the duplicate code in this class dealing with connecting and closing
#to sql. I also wanted to separate the routes to different files and group them based on the resources they were hitting

@app.route('/products', methods=['GET'])
def products():
    connection = sqlite3.connect('dmdb.sqlite')
    cursor = connection.cursor()

    query = "SELECT * FROM product"
    result = cursor.execute(query)
    products = []
    for row in result:
        products.append({
            'id': row[0],
            'vendorID': row[1],
            'created_at': row[2],
            'title': row[3],
            'listingType': row[4],
            'price': row[5]
        })

    connection.close()
    return jsonify(products)


@app.route('/totalrevenue', methods=['GET'])
def totalRevenue():
    connection = sqlite3.connect('dmdb.sqlite')
    cursor = connection.cursor()

    query = "SELECT SUM(p.price) FROM 'order' o join product p on o.product_id = p.id"
    result = cursor.execute(query)
    row = result.fetchone()
    # total = {'totalRevenue': row[0]}

    connection.close()
    return jsonify(row[0])


@app.route('/revenuepermonth', methods=['GET'])
def revenuepermonth():
    connection = sqlite3.connect('dmdb.sqlite')
    cursor = connection.cursor()

    #originally tried to write a query using MONTH(order_date) and group by MONTH(order_date) but got errors saying
    #no such function MONTH so I don't think sqlite supports it
    #Would also ask a PO here if I need a where clause to check order_dates are in the current year. The sample data only
    #creates data for this year but I'm not sure how this would be used in a real scenario
    query = "SELECT order_date, p.price FROM 'order' o join product p on o.product_id = p.id"
    result = cursor.execute(query)

    revenuePerMonthArray = revenue_data_converters.totalRevenuePerMonth(result)

    connection.close()
    return jsonify(revenuePerMonthArray)


@app.route('/vendor/<int:vendorID>', methods=['GET'])
def vendor(vendorID):
    connection = sqlite3.connect('dmdb.sqlite')
    cursor = connection.cursor()

    query = "SELECT * FROM vendor WHERE id=?"
    result = cursor.execute(query, (vendorID,))
    row = result.fetchone()
    vendor = {'id': row[0], 'created_at': row[1], 'name': row[2]}

    connection.close()
    return jsonify(vendor)


@app.route('/orders/<int:productID>', methods=['GET'])
def orders(productID):
    connection = sqlite3.connect('dmdb.sqlite')
    cursor = connection.cursor()

    query = "SELECT * FROM 'order' WHERE product_id=?"
    result = cursor.execute(query, (productID,))
    orders = []
    for row in result:
        orders.append({
            'id': row[0],
            'product_id': row[1],
            'created_at': row[2],
            'full_name': row[3],
            'order_date': row[4],
        })

    connection.close()
    return jsonify(orders)