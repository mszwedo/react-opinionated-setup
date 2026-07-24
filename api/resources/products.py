from flask_restful import Resource
from models import Product

#Tried to implement flask-RESTful style endpoint for the GET method of /products but had issues with the configuration
#so I implemented this in the routes.py file
class ProductList(Resource):

    def get(self):
        return {'products': [prod.json() for prod in Product.find_all()]}