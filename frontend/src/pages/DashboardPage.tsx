import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../services/userServices";
import type { User } from "../types/user";

function DashboardPage() {
  const navigate = useNavigate();

  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Could not load user.");
      })
      .finally(() => setLoading(false));
  }, []);

  function handleLogout() {
    localStorage.removeItem("access_token");
    navigate("/login");
  }

  if (loading) {
    return (
      <main>
        <p>Loading your account...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main>
        <p role="alert">{error}</p>
        <button onClick={handleLogout}>Return to login</button>
      </main>
    );
  }

  return (
    <main>
      <h1>Dashboard</h1>
      {user && <p>Logged in as: {user.email}</p>}

      <button onClick={handleLogout}>Log out</button>
    </main>
  );
}

export default DashboardPage;
