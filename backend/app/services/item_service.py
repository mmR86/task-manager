from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.item import Item
from app.schemas.item import ItemCreate, ItemUpdate


def create_item(
    db: Session,
    item_data: ItemCreate,
    owner_id: int,
) -> Item:
    item = Item(
        title=item_data.title,
        description=item_data.description,
        owner_id=owner_id,
    )

    db.add(item)
    db.commit()
    db.refresh(item)

    return item


def get_user_items(db: Session, owner_id: int) -> list[Item]:
    statement = select(Item).where(Item.owner_id == owner_id)
    return list(db.scalars(statement).all())


def get_user_item(
    db: Session,
    item_id: int,
    owner_id: int,
) -> Item | None:
    statement = select(Item).where(
        Item.id == item_id,
        Item.owner_id == owner_id,
    )
    return db.scalar(statement)


def update_item(
    db: Session,
    item: Item,
    item_data: ItemUpdate,
) -> Item:
    update_data = item_data.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(item, field, value)

    db.commit()
    db.refresh(item)

    return item


def delete_item(db: Session, item: Item) -> None:
    db.delete(item)
    db.commit()