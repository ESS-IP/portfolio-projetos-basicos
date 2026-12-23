from pydantic import BaseModel, Field


class ProductCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    sku: str = Field(min_length=2, max_length=40)
    quantity: int = Field(ge=0)
    price: float = Field(ge=0)

class ProductUpdate(ProductCreate):
    pass
