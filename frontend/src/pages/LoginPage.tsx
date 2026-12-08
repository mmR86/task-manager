import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authServices";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await loginUser({ email, password });

      localStorage.setItem("access_token", result.access_token);
      navigate("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1 className="slide-in-top">Log in</h1>

      <form onSubmit={handleSubmit}>
        <div className="form">
          <div className="slide-in-left">
            <label htmlFor="email">Email</label>
            <br />
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="slide-in-left">
            <label htmlFor="password">Password</label>
            <br />
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error && <p role="alert">{error}</p>}

          <button type="submit" disabled={loading} className="fade-in-fwd">
            {loading ? "Logging in..." : "Log in"}
          </button>
        </div>
      </form>

      <p className="fade-in-fwd">
        Don't have an account?{" "}
        <a href="/register" className="button-link fade-in-fwd">
          Register
        </a>
      </p>
    </main>
  );
}

export default LoginPage;
