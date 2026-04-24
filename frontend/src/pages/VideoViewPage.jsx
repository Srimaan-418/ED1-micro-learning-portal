import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getAllVideos } from "../services/videoService";
import { getUserProgress } from "../services/apiService";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import VideoPlayer from "../components/VideoPlayer";
import "./VideoViewPage.css";

export default function VideoViewPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [allVideos, setAllVideos] = useState([]);
  const [watchedIds, setWatchedIds] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getAllVideos(),
      user?.role === "STUDENT" ? getUserProgress(user.id) : Promise.resolve([]),
    ]).then(([vids, prog]) => {
      setAllVideos(vids || []);
      setWatchedIds(new Set((prog || []).map((p) => p.videoId)));
      const found = (vids || []).find((v) => String(v.id) === String(id));
      setVideo(found || null);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id, user]);

  const handleWatched = (videoId) => {
    setWatchedIds((prev) => new Set([...prev, videoId]));
  };

  if (loading) {
    return (
      <div className="page-root">
        <Navbar />
        <main className="page-wrapper vv-main">
          <div className="vv-loading animate-pulse">Loading video...</div>
        </main>
      </div>
    );
  }

  if (!video) {
    return (
      <div className="page-root">
        <Navbar />
        <main className="page-wrapper vv-main">
          <div className="vv-not-found">
            <p>Video not found.</p>
            <button className="btn btn-ghost" onClick={() => navigate("/videos")}>← Back to Library</button>
          </div>
        </main>
      </div>
    );
  }

  const related = allVideos.filter((v) => v.id !== video.id).slice(0, 6);

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper vv-main">
        <button className="btn btn-ghost vv-back" onClick={() => navigate("/videos")}>
          ← Back to Library
        </button>

        <div className="vv-layout animate-fade-up">
          <div className="vv-player-col">
            <VideoPlayer video={video} onWatched={handleWatched} />
          </div>

          <aside className="vv-sidebar">
            <h3 className="vv-sidebar-title">Up Next</h3>
            <div className="vv-related">
              {related.map((v) => (
                <div
                  key={v.id}
                  className={`vv-related-item ${watchedIds.has(v.id) ? "watched" : ""}`}
                  onClick={() => navigate(`/videos/${v.id}`)}
                >
                  <div className="vv-related-icon">▶</div>
                  <div className="vv-related-info">
                    <span className="vv-related-title">{v.title}</span>
                    {watchedIds.has(v.id) && <span className="badge badge-green" style={{ fontSize: 10 }}>Watched</span>}
                  </div>
                </div>
              ))}
              {related.length === 0 && <p className="vv-no-related">No other videos yet.</p>}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
