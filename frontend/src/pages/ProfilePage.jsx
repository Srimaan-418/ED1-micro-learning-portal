import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { changePassword } from "../services/authService";
import Navbar from "../components/Navbar";
import "./ProfilePage.css";

export default function ProfilePage() {
  const { user } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", msg: "" });

    if (newPassword !== confirmPassword) {
      setStatus({ type: "error", msg: "New passwords do not match." });
      return;
    }

    if (newPassword.length < 6) {
      setStatus({ type: "error", msg: "Password must be at least 6 characters long." });
      return;
    }

    setLoading(true);
    try {
      const res = await changePassword(user.username, oldPassword, newPassword);
      if (res.status === 200) {
        setStatus({ type: "success", msg: "Password successfully updated!" });
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        setStatus({ type: "error", msg: res.data || "Failed to update password." });
      }
    } catch (err) {
      setStatus({ type: "error", msg: "A server error occurred." });
    }
    setLoading(false);
  };

  if (!user) return null;

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper profile-main">
        <div className="profile-header animate-fade-up">
          <h1 className="profile-title">Account Settings</h1>
          <p className="profile-sub">Manage your profile and security preferences</p>
        </div>

        <div className="profile-card card animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="profile-info">
            <div className="profile-avatar">{user.username.charAt(0).toUpperCase()}</div>
            <div className="profile-details">
              <div className="profile-email">{user.username}</div>
              <div className="profile-role badge badge-ghost" style={{ marginTop: 8 }}>{user.role}</div>
            </div>
          </div>

          <form className="profile-form" onSubmit={handleSubmit}>
            <h2 className="profile-form-title">Change Password</h2>
            
            <div className="form-field">
              <label>Current Password</label>
              <input type="password" placeholder="Enter current password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required />
            </div>
            
            <div className="form-field">
              <label>New Password</label>
              <input type="password" placeholder="Min. 6 characters" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
            </div>

            <div className="form-field">
              <label>Confirm New Password</label>
              <input type="password" placeholder="Repeat new password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
            </div>

            {status.msg && <div className={`profile-alert ${status.type}`}>{status.msg}</div>}

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: "8px" }}>
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}