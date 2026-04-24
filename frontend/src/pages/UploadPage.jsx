import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { uploadVideo } from "../services/videoService";
import Navbar from "../components/Navbar";
import "./UploadPage.css";

export default function UploadPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({ title: "", description: "", tags: "" });
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleFile = (f) => {
    if (f && f.type.startsWith("video/")) setFile(f);
    else setStatus({ type: "error", msg: "Please select a valid video file." });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { 
        setStatus({ type: "error", msg: "Please select a video file." }); 
        return; 
    }
    setLoading(true);
    setStatus({ type: "", msg: "" });

    try {
        // Pass the 4 explicit arguments that the service file is expecting.
        // Make sure to pass user.username, not user.id, to match your backend.
        const res = await uploadVideo(
            file, 
            form.title, 
            form.description, 
            user.username 
        );
        
        // If we get here without an error, the upload was a success
        setStatus({ type: "success", msg: "Video uploaded successfully!" });
        setForm({ title: "", description: "", tags: "" });
        setFile(null);
        
    } catch (err) {
        // Axios errors are caught here
        const errorMessage = err.response?.data || "Upload failed due to a server error.";
        setStatus({ type: "error", msg: errorMessage });
    } finally {
        setLoading(false);
    }
  };

  const formatSize = (bytes) => bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${(bytes / 1e3).toFixed(0)} KB`;

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper upload-main">
        <div className="upload-header animate-fade-up">
          <h1 className="upload-title">Upload Video</h1>
          <p className="upload-sub">Share your expertise with students on the platform</p>
        </div>

        <form className="upload-form animate-fade-up" style={{ animationDelay: "0.1s" }} onSubmit={handleSubmit}>
          <div
            className={`drop-zone ${dragOver ? "dragover" : ""} ${file ? "has-file" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => document.getElementById("file-input").click()}
          >
            <input
              id="file-input"
              type="file"
              accept="video/*"
              style={{ display: "none" }}
              onChange={(e) => handleFile(e.target.files[0])}
            />
            {file ? (
              <div className="drop-file-info">
                <div className="drop-file-icon">🎬</div>
                <span className="drop-file-name">{file.name}</span>
                <span className="drop-file-size">{formatSize(file.size)}</span>
                <button
                  type="button"
                  className="btn btn-ghost"
                  style={{ marginTop: 8 }}
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}
                >
                  Change file
                </button>
              </div>
            ) : (
              <div className="drop-placeholder">
                <div className="drop-icon">↑</div>
                <p className="drop-text">Drag & drop your video here</p>
                <p className="drop-hint">or click to browse — MP4, WebM, MOV supported</p>
              </div>
            )}
          </div>

          <div className="upload-fields">
            <div className="form-field">
              <label>Video Title *</label>
              <input name="title" placeholder="e.g. Introduction to React Hooks" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-field">
              <label>Description</label>
              <textarea name="description" rows={3} placeholder="What will students learn from this video?" value={form.description} onChange={handleChange} />
            </div>
            <div className="form-field">
              <label>Tags</label>
              <input name="tags" placeholder="e.g. react, javascript, hooks (comma-separated)" value={form.tags} onChange={handleChange} />
            </div>
          </div>

          {status.msg && (
            <div className={`upload-alert ${status.type}`}>{status.msg}</div>
          )}

          <button type="submit" className="btn btn-primary upload-submit" disabled={loading}>
            {loading ? "Uploading..." : "Upload Video →"}
          </button>
        </form>
      </main>
    </div>
  );
}
