import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Register() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      await register({ name, email, password });

      setSuccess("Account created successfully!");

      setTimeout(() => {
        navigate("/login");
      }, 1200);

    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Try again."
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
          <h1>Your shopping journey starts here.</h1>
          <p>
            Create your YellowCart account and explore
            a world of amazing products and exciting discoveries.
          </p>

          <div className="auth-visual-icon">✨</div>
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

          <h1>Create Account</h1>

          <p>Join YellowCart and start shopping today.</p>

          {error && (
            <div className="auth-error">{error}</div>
          )}

          {success && (
            <div className="auth-success">{success}</div>
          )}

          <form onSubmit={handleSubmit}>

            <label>Full Name</label>

            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <div className="auth-footer">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </div>

          <Link to="/" className="back-home">
            <ArrowLeft size={15} /> Back to Home
          </Link>

        </div>
      </div>

    </div>
  );
}

export default Register;