import { useState } from "react";
import type { FormEvent } from "react";
import type { ItemCreate } from "../types/item";

interface ItemFormProps {
  onCreate: (data: ItemCreate) => Promise<void>;
}

function ItemForm({ onCreate }: ItemFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setError("Please enter a task title.");
      return;
    }

    setSubmitting(true);

    try {
      await onCreate({
        title: trimmedTitle,
        description: description.trim() || null,
      });

      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create task.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form color-transition">
        <h2 className="fade-in-fwd">New task</h2>

        <div className="fade-in-fwd">
          <label htmlFor="task-title">Title</label>
          <br />
          <input
            id="task-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            maxLength={255}
            required
          />
        </div>

        <div className="fade-in-fwd">
          <label htmlFor="task-description">Description (optional)</label>
          <br />
          <textarea
            id="task-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </div>
        {error && <p role="alert">{error}</p>}

        <button type="submit" disabled={submitting} className="fade-in-fwd">
          {submitting ? "Adding..." : "Add"}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
