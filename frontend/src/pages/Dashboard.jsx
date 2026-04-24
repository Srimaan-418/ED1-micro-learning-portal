import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUserProgress } from "../services/apiService";
import { getAllVideos } from "../services/videoService";
import Navbar from "../components/Navbar";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const [progress, setProgress] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getAllVideos(),
      user?.role === "STUDENT" ? getUserProgress(user.id) : Promise.resolve([]),
    ]).then(([vids, prog]) => {
      setVideos(vids || []);
      setProgress(prog || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [user]);

  const watchedIds = new Set(progress.map((p) => p.videoId));
  const watchedCount = watchedIds.size;
  const percent = videos.length > 0 ? Math.round((watchedCount / videos.length) * 100) : 0;

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper dashboard-main">
        <div className="dashboard-hero animate-fade-up">
          <div>
            <p className="hero-greeting">Good day,</p>
            <h1 className="hero-name">{user?.username?.split("@")[0]}</h1>
            <p className="hero-sub">{user?.role === "STUDENT" ? "Keep up the momentum — your next lesson awaits." : "Your students are waiting for new content."}</p>
          </div>
          <div className={`role-banner badge badge-${user?.role?.toLowerCase()}`}>
            {user?.role === "STUDENT" ? "Student" : "Expert / Instructor"}
          </div>
        </div>

        {user?.role === "STUDENT" && (
          <div className="stats-row animate-fade-up" style={{ animationDelay: "0.1s" }}>
            <div className="stat-card card">
              <span className="stat-label">Total Videos</span>
              <span className="stat-value">{videos.length}</span>
            </div>
            <div className="stat-card card">
              <span className="stat-label">Videos Watched</span>
              <span className="stat-value" style={{ color: "var(--accent-bright)" }}>{watchedCount}</span>
            </div>
            <div className="stat-card card progress-card">
              <span className="stat-label">Completion</span>
              <span className="stat-value">{percent}%</span>
              <div className="progress-bar-wrap">
                <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
              </div>
            </div>
          </div>
        )}

        <div className="dashboard-sections animate-fade-up" style={{ animationDelay: "0.2s" }}>
          {user?.role === "STUDENT" && (
            <div className="dashboard-section card">
              <div className="section-header">
                <h2 className="section-title">Continue Learning</h2>
                <Link to="/videos" className="btn btn-ghost">Browse all →</Link>
              </div>
              {loading ? (
                <p className="loading-text animate-pulse">Loading...</p>
              ) : videos.length === 0 ? (
                <p className="empty-text">No videos available yet. Check back soon!</p>
              ) : (
                <div className="recent-videos">
                  {videos.filter((v) => !watchedIds.has(v.id)).slice(0, 4).map((v) => (
                    <Link to={`/videos/${v.id}`} key={v.id} className="recent-video-item">
                      <div className="rv-icon">▶</div>
                      <div className="rv-info">
                        <span className="rv-title">{v.title}</span>
                        <span className="rv-desc">{v.description?.slice(0, 50)}...</span>
                      </div>
                    </Link>
                  ))}
                  {videos.filter((v) => !watchedIds.has(v.id)).length === 0 && (
                    <p className="empty-text" style={{ textAlign: "center", padding: "20px 0" }}>
                      🎉 All videos watched!
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {user?.role === "EXPERT" && (
            <div className="expert-actions">
              <Link to="/upload" className="expert-card card">
                <div className="expert-card-icon">↑</div>
                <h3>Upload Video</h3>
                <p>Share your expertise with students</p>
              </Link>
              <Link to="/analytics" className="expert-card card">
                <div className="expert-card-icon">◎</div>
                <h3>Analytics</h3>
                <p>Track course performance & engagement</p>
              </Link>
              <Link to="/courses/create" className="expert-card card">
                <div className="expert-card-icon">+</div>
                <h3>Create Course</h3>
                <p>Organise videos into a curriculum</p>
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
