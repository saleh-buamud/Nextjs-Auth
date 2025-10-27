"use client";

import { useState } from "react";
import axios from "axios";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const res = await axios.post("/api/login", { email, password });
            localStorage.setItem("token", res.data.token);

            setMessage("✅ Login successful!");
            setTimeout(() => {
                window.location.href = "/dashboard";
            }, 700);
        } catch (err) {
            if (err.response?.status === 401) {
                setMessage("❌ Invalid credentials");
            } else {
                setMessage("❌ Server error");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="page-root">
            <form className="login-card" onSubmit={handleLogin}>
                <h2>Welcome Back 👋</h2>
                <p className="subtitle">Sign in to your account</p>

                <div className="input-group">
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group">
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

                {message && <p className="message">{message}</p>}
            </form>

            <style jsx>{`
        .page-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(160deg, #eef2ff 0%, #f9fafb 100%);
          font-family: Inter, system-ui, sans-serif;
          padding: 24px;
        }

        .login-card {
          background: #fff;
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.06);
          width: 100%;
          max-width: 400px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          border: 1px solid rgba(99,102,241,0.08);
          text-align: center;
        }

        h2 {
          font-size: 24px;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 4px;
        }

        .subtitle {
          font-size: 14px;
          color: #6b7280;
          margin-bottom: 16px;
        }

        .input-group input {
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid #e5e7eb;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
        }

        .input-group input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }

        button {
          background: linear-gradient(90deg, #6366f1, #4f46e5);
          color: white;
          font-weight: 600;
          padding: 10px 12px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 14px rgba(99,102,241,0.25);
        }

        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .message {
          font-size: 13px;
          margin-top: 8px;
          color: #374151;
        }

        @media (max-width: 480px) {
          .login-card {
            padding: 24px;
          }
        }
      `}</style>
        </main>
    );
}
