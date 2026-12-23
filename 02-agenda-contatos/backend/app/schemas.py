from pydantic import BaseModel, Field


class ContactCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=160)
    phone: str = Field(default="", max_length=30)

class ContactUpdate(ContactCreate):
    pass
