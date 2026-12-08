import { Route, Routes } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";

function HomePage() {
  return (
    <main>
      <h1 className="slide-in-top">Task Manager</h1>
      <p className="slide-in-left">
        Welcome to your task management application.
      </p>

      <nav className="nav-links">
        <a href="/login" className="button-link fade-in-fwd">
          Login
        </a>
        <a href="/register" className="button-link fade-in-fwd">
          Register
        </a>
      </nav>
    </main>
  );
}

function NotFoundPage() {
  return <h1>404 - Page not found</h1>;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
