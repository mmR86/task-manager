import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getCurrentUser } from "../services/userServices";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} from "../services/itemServices";

import type { User } from "../types/user";
import type { Item, ItemCreate } from "../types/item";

import ItemForm from "../components/ItemForm";
import ItemList from "../components/ItemList";

function DashboardPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadItems() {
    const data = await getItems();
    setItems(data);
  }

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [currentUser, userItems] = await Promise.all([
          getCurrentUser(),
          getItems(),
        ]);

        setUser(currentUser);
        setItems(userItems);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not load dashboard.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadDashboard();
  }, []);

  async function handleCreate(data: ItemCreate) {
    await createItem(data);
    await loadItems();
  }

  async function handleToggle(item: Item) {
    await updateItem(item.id, {
      is_completed: !item.is_completed,
    });
    await loadItems();
  }

  async function handleDelete(itemId: number) {
    await deleteItem(itemId);
    await loadItems();
  }

  async function handleEdit(
    itemId: number,
    title: string,
    description: string | null,
  ) {
    await updateItem(itemId, { title, description });
    await loadItems();
  }

  function handleLogout() {
    localStorage.removeItem("access_token");
    navigate("/login");
  }

  if (loading) {
    return (
      <main>
        <p className="fade-in-fwd">Loading dashboard...</p>
      </main>
    );
  }

  return (
    <main>
      <h1 className="slide-in-top">Task Manager</h1>

      {user && <p className="slide-in-left">Logged in as: {user.email}</p>}

      <button type="button" onClick={handleLogout} className="fade-in-fwd">
        Log out
      </button>

      {error && <p role="alert">{error}</p>}

      <ItemForm onCreate={handleCreate} />

      <ItemList
        items={items}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />
    </main>
  );
}

export default DashboardPage;
