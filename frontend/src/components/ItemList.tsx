import { useState } from "react";
import type { FormEvent } from "react";
import type { Item } from "../types/item";

interface ItemListProps {
  items: Item[];
  onToggle: (item: Item) => Promise<void>;
  onDelete: (itemId: number) => Promise<void>;
  onEdit: (
    itemId: number,
    title: string,
    description: string | null,
  ) => Promise<void>;
}

function ItemList({ items, onToggle, onDelete, onEdit }: ItemListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function startEditing(item: Item) {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description ?? "");
    setError("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingId === null || !title.trim()) {
      setError("Task title cannot be empty.");
      return;
    }

    try {
      await onEdit(editingId, title.trim(), description.trim() || null);
      setEditingId(null);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update task.");
    }
  }

  if (items.length === 0) {
    return <p>You don't have any tasks yet.</p>;
  }

  return (
    <section className="fade-in-fwd form">
      <h2>Your tasks</h2>

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {editingId === item.id ? (
              <form
                onSubmit={handleSave}
                className="edit-form  color-transition"
              >
                <label htmlFor={`edit-title-${item.id}`}>Title</label>
                <input
                  style={{ width: "168px", marginTop: "-10px" }}
                  id={`edit-title-${item.id}`}
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  maxLength={255}
                  required
                />

                <label htmlFor={`edit-description-${item.id}`}>
                  Description
                </label>
                <textarea
                  style={{ width: "168px", marginTop: "-10px" }}
                  id={`edit-description-${item.id}`}
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />

                {error && <p role="alert">{error}</p>}
                <div className="nav-links">
                  <button type="submit">Save</button>
                  <button type="button" onClick={() => setEditingId(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="item-box color-transition">
                <label>
                  <input
                    type="checkbox"
                    checked={item.is_completed}
                    onChange={() => void onToggle(item)}
                  />
                  <span
                    style={{
                      textDecoration: item.is_completed
                        ? "line-through"
                        : "none",
                      fontSize: "150%",
                      marginLeft: "5px",
                    }}
                  >
                    {item.title}
                  </span>
                </label>

                {item.description && (
                  <p style={{ fontSize: "120%" }}>{item.description}</p>
                )}
                <nav className="nav-links">
                  <button type="button" onClick={() => startEditing(item)}>
                    Edit
                  </button>

                  <button type="button" onClick={() => void onDelete(item.id)}>
                    Delete
                  </button>
                </nav>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ItemList;
