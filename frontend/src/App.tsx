import { Link, Route, Routes } from "react-router-dom";

function HomePage() {
  return (
    <main>
      <h1>Task Manager</h1>
      <p>Welcome to your task management application.</p>

      <nav>
        <Link to="/login">Login</Link>
        {" | "}
        <Link to="/register">Register</Link>
      </nav>
    </main>
  );
}

function LoginPage() {
  return <h1>Login page</h1>;
}

function RegisterPage() {
  return <h1>Registration page</h1>;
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
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
