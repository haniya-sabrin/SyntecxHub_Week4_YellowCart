import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password."
      );
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-visual">
        <Link to="/" className="logo">
          <ShoppingBag size={28} />
          YELLOW<span className="logo-highlight">CART</span>
        </Link>

        <div>
          <h1>Welcome back to brighter shopping.</h1>
          <p>
            Your favourite products are waiting for you.
            Sign in and discover something special today.
          </p>

          <div className="auth-visual-icon">🛍️</div>
        </div>

        <div className="auth-visual-footer">
          © 2026 YellowCart. Shopping made brighter.
        </div>
      </div>

      <div className="auth-content">
        <div className="auth-card">

          <div className="auth-logo">
            <ShoppingBag size={32} />
            <h2>
              YELLOW<span>CART</span>
            </h2>
          </div>

          <h1>Welcome Back!</h1>

          <p>Login to continue shopping with us.</p>

          {error && (
            <div className="auth-error">{error}</div>
          )}

          <form onSubmit={handleSubmit}>

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <div className="auth-footer">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </div>

          <Link to="/" className="back-home">
            <ArrowLeft size={15} /> Back to Home
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Login;