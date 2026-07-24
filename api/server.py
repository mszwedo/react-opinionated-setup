from config import app
from flask_restful import Api
from resources.products import ProductList

import routes

#Was having an issue with the configuration of flask-RESTful so changed the implementation of the endpoint to
#the routes.py file
# api = Api(app)
# api.add_resource(ProductList, '/products')

if __name__ == "__main__":
    app.run(debug=True, port=5001)
