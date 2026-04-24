import { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUserNotifications, markNotificationRead } from "../services/apiService";
import "./Navbar.css";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [notifications, setNotifications] = useState([]);
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    if (user) {
      getUserNotifications(user.id).then(setNotifications).catch(() => {});
    }
  }, [user]);

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => { logout(); navigate("/login"); };

  const handleMarkRead = async (id) => {
    await markNotificationRead(id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const unread = notifications.filter((n) => !n.read).length;
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner page-wrapper">
        <Link to="/dashboard" className="navbar-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-text">MicroLearn</span>
        </Link>

        <div className="navbar-links">
          <Link to="/dashboard" className={`nav-link ${isActive("/dashboard") ? "active" : ""}`}>Dashboard</Link>
          {user?.role === "STUDENT" && (
            <Link to="/videos" className={`nav-link ${isActive("/videos") ? "active" : ""}`}>Library</Link>
          )}
          {user?.role === "EXPERT" && (
            <>
              <Link to="/upload" className={`nav-link ${isActive("/upload") ? "active" : ""}`}>Upload</Link>
              <Link to="/analytics" className={`nav-link ${isActive("/analytics") ? "active" : ""}`}>Analytics</Link>
            </>
          )}
        </div>

        <div className="navbar-actions">
          <div className="notif-wrapper" ref={notifRef}>
            <button className="notif-btn" onClick={() => setShowNotifs((v) => !v)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              {unread > 0 && <span className="notif-badge">{unread}</span>}
            </button>
            {showNotifs && (
              <div className="notif-dropdown">
                <div className="notif-header">
                  <span>Notifications</span>
                  {unread > 0 && <span className="badge badge-amber">{unread} new</span>}
                </div>
                {notifications.length === 0 ? (
                  <p className="notif-empty">All caught up!</p>
                ) : (
                  notifications.slice(0, 8).map((n) => (
                    <div key={n.id} className={`notif-item ${n.read ? "read" : "unread"}`} onClick={() => handleMarkRead(n.id)}>
                      {!n.read && <span className="notif-dot" />}
                      <p>{n.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          <div className="user-chip">
            <div className="user-avatar">{user?.username?.[0]?.toUpperCase()}</div>
            <div className="user-info">
              <span className="user-name">{user?.username?.split("@")[0]}</span>
              <span className={`badge badge-${user?.role?.toLowerCase()}`}>{user?.role}</span>
            </div>
          </div>

          <button className="btn btn-ghost" onClick={handleLogout}>Sign out</button>
        </div>
      </div>
    </nav>
  );
}
