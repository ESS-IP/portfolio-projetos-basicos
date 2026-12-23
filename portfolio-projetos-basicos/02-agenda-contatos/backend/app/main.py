from pathlib import Path
from fastapi import Depends, FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from sqlalchemy import or_
from . import models, schemas
from .database import Base, engine, get_db

BASE_DIR = Path(__file__).resolve().parents[2]
FRONTEND_DIR = BASE_DIR / "frontend"

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Agenda de Contatos API", description="API REST de estudo — Agenda de Contatos.", version="1.0.0")
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

@app.get("/", include_in_schema=False)
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/api/contacts")
def list_contacts(search: str = "", db: Session = Depends(get_db)):
    query = db.query(models.Contact)
    if search.strip():
        term = f"%{search.strip()}%"
        query = query.filter(or_(models.Contact.name.ilike(term), models.Contact.email.ilike(term)))
    return query.order_by(models.Contact.name).all()

@app.post("/api/contacts", status_code=201)
def create_contact(payload: schemas.ContactCreate, db: Session = Depends(get_db)):
    email = payload.email.strip().lower()
    if db.query(models.Contact).filter(models.Contact.email == email).first():
        raise HTTPException(status_code=409, detail="Este e-mail já está cadastrado.")
    item = models.Contact(name=payload.name.strip(), email=email, phone=payload.phone.strip())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@app.put("/api/contacts/{item_id}")
def update_contact(item_id: int, payload: schemas.ContactUpdate, db: Session = Depends(get_db)):
    item = db.query(models.Contact).filter(models.Contact.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Contato não encontrado.")
    email = payload.email.strip().lower()
    duplicate = db.query(models.Contact).filter(models.Contact.email == email, models.Contact.id != item_id).first()
    if duplicate:
        raise HTTPException(status_code=409, detail="Este e-mail já pertence a outro contato.")
    item.name, item.email, item.phone = payload.name.strip(), email, payload.phone.strip()
    db.commit()
    db.refresh(item)
    return item

@app.delete("/api/contacts/{item_id}", status_code=204)
def delete_contact(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Contact).filter(models.Contact.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Contato não encontrado.")
    db.delete(item)
    db.commit()
