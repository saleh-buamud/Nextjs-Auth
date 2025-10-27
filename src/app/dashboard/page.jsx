"use client";

import { useEffect, useState } from "react";
import jwt from "jsonwebtoken";

export default function Dashboard() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            window.location.href = "/login";
            return;
        }

        try {
            const decoded = jwt.decode(token);
            if (!decoded) throw new Error("Invalid token");
            setUser(decoded);
        } catch (e) {
            localStorage.removeItem("token");
            window.location.href = "/login";
        }
    }, []);

    if (!user) return <p className="loading">Loading...</p>;

    const initials = (user.name || user.email || "U").split(" ").map(s => s[0]).slice(0, 2).join("").toUpperCase();

    return (
        <main className="page-root">
            <div className="card">
                <div className="card-header">
                    <div className="avatar">{initials}</div>
                    <div className="user-info">
                        <h1>Welcome back</h1>
                        <p className="email">{user.email}</p>
                    </div>
                </div>

                <div className="stats">
                    <div className="stat">
                        <div className="stat-value">12</div>
                        <div className="stat-label">Orders</div>
                    </div>
                    <div className="stat">
                        <div className="stat-value">4</div>
                        <div className="stat-label">Pending</div>
                    </div>
                    <div className="stat">
                        <div className="stat-value">99%</div>
                        <div className="stat-label">Uptime</div>
                    </div>
                </div>

                <div className="actions">
                    <button
                        className="btn primary"
                        onClick={() => alert(`Hello ${user.email}!`)}
                    >
                        Open Dashboard
                    </button>

                    <button
                        className="btn danger"
                        onClick={() => {
                            localStorage.removeItem("token");
                            window.location.href = "/login";
                        }}
                    >
                        Logout
                    </button>
                </div>
            </div>

            <style jsx>{`
        .page-root {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: linear-gradient(180deg, #f7fbff 0%, #f3f5f9 100%);
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
        }

        .loading {
          text-align: center;
          margin-top: 80px;
          font-size: 16px;
          color: #6b7280;
        }

        .card {
          width: 100%;
          max-width: 820px;
          background: #ffffff;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(16,24,40,0.08);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          border: 1px solid rgba(99,102,241,0.06);
        }

        .card-header {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .avatar {
          width: 64px;
          height: 64px;
          border-radius: 12px;
          display: inline-grid;
          place-items: center;
          font-weight: 700;
          font-size: 20px;
          background: linear-gradient(135deg, #eef2ff, #e0f2fe);
          color: #0f172a;
          border: 1px solid rgba(99,102,241,0.12);
        }

        .user-info h1 {
          margin: 0;
          font-size: 20px;
          color: #0f172a;
          font-weight: 700;
        }

        .email {
          margin: 0;
          color: #6b7280;
          font-size: 14px;
        }

        .stats {
          display: flex;
          gap: 12px;
          justify-content: space-between;
        }

        .stat {
          flex: 1 1 0;
          padding: 12px 14px;
          border-radius: 10px;
          background: linear-gradient(180deg, #fafafa, #ffffff);
          border: 1px solid rgba(15,23,42,0.04);
          text-align: center;
        }

        .stat-value {
          font-weight: 700;
          font-size: 18px;
          color: #0f172a;
        }

        .stat-label {
          font-size: 12px;
          color: #9ca3af;
          margin-top: 6px;
        }

        .actions {
          display: flex;
          gap: 12px;
          justify-content: flex-end;
          margin-top: 6px;
        }

        .btn {
          padding: 10px 14px;
          border-radius: 10px;
          border: none;
          cursor: pointer;
          font-weight: 600;
          font-size: 14px;
          box-shadow: 0 6px 18px rgba(16,24,40,0.04);
        }

        .btn.primary {
          background: linear-gradient(90deg, #6366f1, #4f46e5);
          color: white;
        }

        .btn.primary:hover { transform: translateY(-2px); }

        .btn.danger {
          background: transparent;
          color: #ef4444;
          border: 1px solid rgba(239,68,68,0.12);
        }

        .btn.danger:hover { background: rgba(239,68,68,0.04); }

        @media (max-width: 640px) {
          .stats { flex-direction: column; }
          .actions { justify-content: stretch; flex-direction: column; }
          .btn { width: 100%; }
          .card { padding: 18px; }
        }
      `}</style>
        </main>
    );
}
