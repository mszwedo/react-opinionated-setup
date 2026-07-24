from datetime import datetime
from dateutil.relativedelta import relativedelta

from config import db
from models import Vendor, Product, Order

def build_or_refresh_db():
    from config import app
    with app.app_context():
        db.drop_all()
        db.create_all()
        load_db()
        print("data refreshed!")

def load_db():
    dunderMifflin = Vendor(name='Dunder Mifflin')
    db.session.add(dunderMifflin)
    db.session.flush()

    ami_listing = Product(title="Dunder Mifflin Amazon Machine Image", listing_type="ami", price=1000, vendor_id=dunderMifflin.id)
    govcloud_listing = Product(title="Dunder Mifflin for GovCloud", listing_type="saas", price=5000, vendor_id=dunderMifflin.id)
    
    db.session.add(ami_listing)
    db.session.add(govcloud_listing)
    db.session.flush()

    orders = []
    orders.append(Order(full_name="Linus Torvalds", order_date=datetime.now() - relativedelta(months=1), quantity=1, product_id=ami_listing.id))
    orders.append(Order(full_name="Elon Musk", order_date=datetime.now() - relativedelta(months=1), quantity=2, product_id=ami_listing.id))
    orders.append(Order(full_name="Alan Turing", order_date=datetime.now() - relativedelta(months=4), quantity=4, product_id=ami_listing.id))
    orders.append(Order(full_name="Katherine Johnson", order_date=datetime.now() - relativedelta(months=4), quantity=1, product_id=ami_listing.id))
    orders.append(Order(full_name="Margaret Hamilton", order_date=datetime.now() - relativedelta(months=3), quantity=1, product_id=govcloud_listing.id))
    orders.append(Order(full_name="Grace Hopper", order_date=datetime.now() - relativedelta(months=6), quantity=3, product_id=govcloud_listing.id))

    for order in orders:
        db.session.add(order)

    db.session.commit()
