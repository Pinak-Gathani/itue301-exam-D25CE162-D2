
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isSignup) {
        const registerRes = await fetch(`${API}/api/v1/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password, phone })
        });

        const registerData = await registerRes.json();

        if (!registerRes.ok) {
          throw new Error(registerData.message || "Registration failed");
        }
      }

      const res = await fetch(`${API}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok || !data.token) {
        throw new Error(data.message || "Login failed");
      }

      const customer = data.customer || data.user || data.data?.customer || data.data?.user;

      if (!customer) {
        throw new Error("Login response is missing customer details");
      }

      login({ ...data, customer });
      navigate(customer.role === "agent" ? "/agent" : "/my-parcels");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page narrow">
      <h1>{isSignup ? "Create Account" : "Welcome to SwiftParcel"}</h1>
      <p>{isSignup ? "Register to book and track parcels." : "Sign in to book and track your parcels."}</p>

      <form className="panel" onSubmit={submit}>
        {isSignup && (
          <>
            <label>Name
              <input required value={name} onChange={e => setName(e.target.value)} />
            </label>
            <label>Phone
              <input required value={phone} onChange={e => setPhone(e.target.value)} />
            </label>
          </>
        )}

        <label>Email
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)} />
        </label>

        <label>Password
          <input type="password" required minLength="6" value={password} onChange={e => setPassword(e.target.value)} />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Please wait..." : isSignup ? "Sign Up" : "Login"}
        </button>

        <p>
          {isSignup ? "Already have an account? " : "Don't have an account? "}
          <button type="button" onClick={() => {
            setIsSignup(!isSignup);
            setError("");
          }}>
            {isSignup ? "Login" : "Sign Up"}
          </button>
        </p>
      </form>
    </main>
  );
}
