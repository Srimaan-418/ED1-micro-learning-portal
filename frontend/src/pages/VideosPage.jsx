import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function VideoViewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // 1. Fetch the video details (Title, Description, etc.) using Axios
    const fetchVideoDetails = async () => {
      try {
        const response = await api.get(`/videos/${id}`);
        setVideoData(response.data);
      } catch (err) {
        setError("Failed to load video details. It might have been deleted.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideoDetails();
  }, [id]);

  if (loading) return <div className="page-root"><Navbar /><main className="page-wrapper"><p>Loading video...</p></main></div>;
  if (error) return <div className="page-root"><Navbar /><main className="page-wrapper"><p style={{color: 'red'}}>{error}</p></main></div>;

  // 2. Construct the authorized video streaming URL
  // We append the username so Spring Boot knows who is asking for the video
// We use videoData?.filename instead of just id
  const videoStreamUrl = videoData 
    ? `http://localhost:8080/videos/stream/${videoData.filePath}?username=${encodeURIComponent(user.username)}` 
    : "";
  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper" style={{ padding: "40px 20px", maxWidth: "1000px", margin: "0 auto" }}>
        
        <button 
          onClick={() => navigate('/videos')} 
          className="btn btn-ghost" 
          style={{ marginBottom: "20px" }}
        >
          ← Back to Courses
        </button>

        <div className="card animate-fade-up" style={{ overflow: "hidden", backgroundColor: "#000" }}>
          {/* THE VIDEO PLAYER */}
          <video 
            controls 
            autoPlay 
            style={{ width: "100%", maxHeight: "600px", display: "block" }}
            src={videoStreamUrl}
            controlsList="nodownload"
          >
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "0.1s", marginTop: "24px" }}>
          <h1 style={{ fontSize: "28px", marginBottom: "8px", color: "var(--text-main)" }}>
            {videoData?.title || "Untitled Video"}
          </h1>
          <div className="badge badge-primary" style={{ marginBottom: "16px" }}>
            {videoData?.category || "Micro-Learning"}
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "16px", lineHeight: "1.6" }}>
            {videoData?.description || "No description provided for this module."}
          </p>
        </div>

      </main>
    </div>
  );
}