import type { Item } from "../types/item";

interface ItemListProps {
  items: Item[];
  onToggle: (item: Item) => Promise<void>;
  onDelete: (itemId: number) => Promise<void>;
}

function ItemList({ items, onToggle, onDelete }: ItemListProps) {
  if (items.length === 0) {
    return <p>You don't have any tasks yet.</p>;
  }

  return (
    <section>
      <h2>Your tasks</h2>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={item.is_completed}
                onChange={() => void onToggle(item)}
              />
              <span
                style={{
                  textDecoration: item.is_completed ? "line-through" : "none",
                }}
              >
                {item.title}
              </span>
            </label>

            {item.description && <p>{item.description}</p>}

            <button type="button" onClick={() => void onDelete(item.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ItemList;
