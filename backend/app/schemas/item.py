from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator


# validates new task data
class ItemCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: str | None = None


# allows partial updates
class ItemUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=255)
    description: str | None = None
    is_completed: bool | None = None
    @field_validator("title")
    @classmethod
    def title_must_not_be_null(cls, value):
        if value is None:
            raise ValueError("Title cannot be null.")
        return value


# defines the task information returned by the API
class ItemResponse(BaseModel):
    id: int
    title: str
    description: str | None
    is_completed: bool
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)