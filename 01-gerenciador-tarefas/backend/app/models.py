from sqlalchemy import Boolean, Column, Float, Integer, String
from .database import Base


class Task(Base):
    __tablename__ = "tasks"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(120), nullable=False)
    description = Column(String(500), default="")
    completed = Column(Boolean, default=False, nullable=False)
