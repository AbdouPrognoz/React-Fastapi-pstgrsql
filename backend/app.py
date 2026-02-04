from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from tortoise.contrib.fastapi import register_tortoise
from models import Supplier, supplier_pydantic, supplier_pydanticIn , product_pydanticIn , product_pydantic , Products
from dotenv import load_dotenv
import os

# Load environment variables FIRST
load_dotenv()

#mail dependecies
from typing import List
from fastapi import BackgroundTasks
from fastapi_mail import ConnectionConfig, FastMail, MessageSchema, MessageType
from pydantic import BaseModel, EmailStr


app = FastAPI()

# CORS - Allow React frontend to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],  # React/Vite dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def index():
    return {"Msg":"go to /docs for documentation"}

# supplier crud

@app.post("/supplier")
async def add_supplier(supplier_info: supplier_pydanticIn):  # type: ignore[valid-type]
    supplier_obj = await Supplier.create(**supplier_info.dict(exclude_unset=True))
    response = await supplier_pydantic.from_tortoise_orm(supplier_obj)   # serialization happens to the python object to store it and send it 
    return {"status": "ok" , "data": response}


@app.get("/supplier")
async def get_all_suppliers():
    response = await supplier_pydantic.from_queryset(Supplier.all())
    return {"status":"ok" , "data":response}

@app.get("/supplier/{supplier_id}")
async def get_supplier(supplier_id : int):
    response = await supplier_pydantic.from_queryset_single(Supplier.get(id=supplier_id))
    return {"status":"ok" , "data":response}

@app.put("/supplier/{supplier_id}")
async def update_supplier(supplier_id : int , update : supplier_pydanticIn):  # type: ignore[valid-type]
    supplier = await Supplier.get(id=supplier_id)
    update = update.dict(exclude_unset=True)
    supplier.name = update['name']
    supplier.company = update['company']
    supplier.phone = update['phone']
    supplier.email = update['email']


    await supplier.save() 
    response = await supplier_pydantic.from_tortoise_orm(supplier)
    return {"status": "ok" , "data": response}



@app.delete("/supplier/{supplier_id}")
async def delete_supplier(supplier_id :int):
    await Supplier.get(id=supplier_id).delete()
    return {"status": "ok"}


# products crud

@app.post("/product/{supplier_id}")
async def add_product(product_info: product_pydanticIn ,supplier_id: int  ):  # type: ignore[valid-type]
    supplier = await Supplier.get(id=supplier_id)
    product = product_info.dict(exclude_unset=True)
    product_obj = await Products.create(**product, supplied_by=supplier)
    product_obj = await Products.get(id=product_obj.id).prefetch_related('supplied_by')
    response = await product_pydantic.from_tortoise_orm(product_obj)   # serialization happens to the python object to store it and send it 
    return {"status": "ok" , "data": response}


@app.get("/product")
async def get_all_products():
    response = await product_pydantic.from_queryset(Products.all().prefetch_related('supplied_by'))
    return {"status":"ok" , "data":response}

@app.get("/product/{product_id}")
async def get_product(product_id : int):
    product = await Products.get(id=product_id).prefetch_related('supplied_by')
    response = await product_pydantic.from_tortoise_orm(product)
    return {"status":"ok" , "data":response}

@app.put("/product/{product_id}")
async def update_product(product_id : int , update : product_pydanticIn):  # type: ignore[valid-type]
    product = await Products.get(id=product_id)
    update = update.dict(exclude_unset=True)
    product.name = update['name']
    product.quantity_in_stock = update['quantity_in_stock']
    product.quantity_sold = update['quantity_sold']
    product.unit_price = update['unit_price']


    await product.save() 
    response = await product_pydantic.from_tortoise_orm(product)
    return {"status": "ok" , "data": response}



@app.delete("/product/{product_id}")
async def delete_product(product_id :int):
    await Products.get(id=product_id).delete()
    return {"status": "ok"}


class EmailContent(BaseModel):
    message:str 
    subject: str

conf = ConnectionConfig(
    MAIL_USERNAME = os.getenv("EMAIL"),
    MAIL_PASSWORD = os.getenv("PASS"),
    MAIL_FROM = "karim-business@mystore.com",
    MAIL_PORT = 2525,
    MAIL_SERVER = "sandbox.smtp.mailtrap.io",  # Mailtrap server
    MAIL_STARTTLS = True,
    MAIL_SSL_TLS = False,
    USE_CREDENTIALS = True,
    VALIDATE_CERTS = True
)

@app.post("/email/{product_id}")
async def send_mail (product_id :int , content :EmailContent ):
    product = await Products.get(id=product_id)
    supplier = await product.supplied_by
    supplier_email = [supplier.email]  # Must be a list, not a set

    html = f"""
    <h5>karim buisness</h5> 
    <br>
    <p>{content.subject}</p>
    <br>
    <p>{content.message}</p>
    <br>
    <h6>best regards</h6> 

    """
    message = MessageSchema(
            subject=content.subject,
            recipients=supplier_email,  # Can include "Name <email@domain.com>" format
            body=html,
            subtype=MessageType.html)

    fm = FastMail(conf)
    await fm.send_message(message)
    return {"status": "ok"}





register_tortoise(
    app,
    db_url=os.getenv("DATABASE_URL"),
    modules={"models": ["models"]},
    generate_schemas=True,
    add_exception_handlers=True,
)