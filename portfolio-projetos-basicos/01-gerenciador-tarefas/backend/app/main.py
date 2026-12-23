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

app = FastAPI(title="Gerenciador de Tarefas API", description="API REST de estudo — Gerenciador de Tarefas.", version="1.0.0")
app.mount("/static", StaticFiles(directory=FRONTEND_DIR), name="static")

@app.get("/", include_in_schema=False)
def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/api/tasks")
def list_tasks(db: Session = Depends(get_db)):
    return db.query(models.Task).order_by(models.Task.id.desc()).all()

@app.post("/api/tasks", status_code=201)
def create_task(payload: schemas.TaskCreate, db: Session = Depends(get_db)):
    item = models.Task(title=payload.title.strip(), description=payload.description.strip())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@app.put("/api/tasks/{item_id}")
def update_task(item_id: int, payload: schemas.TaskUpdate, db: Session = Depends(get_db)):
    item = db.query(models.Task).filter(models.Task.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada.")
    item.title = payload.title.strip()
    item.description = payload.description.strip()
    item.completed = payload.completed
    db.commit()
    db.refresh(item)
    return item

@app.delete("/api/tasks/{item_id}", status_code=204)
def delete_task(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.Task).filter(models.Task.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Tarefa não encontrada.")
    db.delete(item)
    db.commit()
