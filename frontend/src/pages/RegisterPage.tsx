import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authServices";

function RegisterPage() {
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
      await registerUser({ email, password });
      navigate("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1 className="slide-in-top">Create an account</h1>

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
              minLength={8}
            />
          </div>

          {error && <p role="alert">{error}</p>}

          <button type="submit" disabled={loading} className="fade-in-fwd">
            {loading ? "Creating account..." : "Register"}
          </button>
        </div>
      </form>

      <p className="fade-in-fwd">
        Already have an account?{" "}
        <a href="/login" className="button-link fade-in-fwd">
          Login
        </a>
      </p>
    </main>
  );
}

export default RegisterPage;
