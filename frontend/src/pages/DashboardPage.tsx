import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("access_token");
    navigate("/login");
  }

  return (
    <main>
      <h1>Dashboard</h1>
      <p>You are logged in.</p>

      <button onClick={handleLogout}>Log out</button>
    </main>
  );
}

export default DashboardPage;
