from pathlib import Path
from fastapi import Depends, FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from . import models, schemas
from .database import Base, engine, get_db

BASE_DIR = Path(__file__).resolve().parents[2]
FRONTEND_DIR = BASE_DIR / "frontend"

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Controle de Estoque API", description="API REST de estudo — Controle de Estoque.", version="1.0.0")
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

@app.get("/", include_in_schema=False)
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/api/products")
def list_products(db: Session = Depends(get_db)):
    return db.query(models.Product).order_by(models.Product.name).all()

@app.post("/api/products", status_code=201)
def create_product(payload: schemas.ProductCreate, db: Session = Depends(get_db)):
    sku = payload.sku.strip().upper()
    if db.query(models.Product).filter(models.Product.sku == sku).first():
        raise HTTPException(status_code=409, detail="Já existe um produto com este código.")
    item = models.Product(name=payload.name.strip(), sku=sku, quantity=payload.quantity, price=payload.price)
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@app.put("/api/products/{item_id}")
def update_product(item_id: int, payload: schemas.ProductUpdate, db: Session = Depends(get_db)):
    item = db.query(models.Product).filter(models.Product.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Produto não encontrado.")
    sku = payload.sku.strip().upper()
    duplicate = db.query(models.Product).filter(models.Product.sku == sku, models.Product.id != item_id).first()
    if duplicate:
        raise HTTPException(status_code=409, detail="Este código já pertence a outro produto.")
    item.name, item.sku = payload.name.strip(), sku
    item.quantity, item.price = payload.quantity, payload.price
    db.commit()
    db.refresh(item)
    return item

@app.delete("/api/products/{item_id}", status_code=204)
def delete_product(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Product).filter(models.Product.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Produto não encontrado.")
    db.delete(item)
    db.commit()
