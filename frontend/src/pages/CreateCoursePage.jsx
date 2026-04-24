import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createCourse, addVideoToCourse, getCourseCurriculum } from "../services/courseService";
import Navbar from "../components/Navbar";
import "./CreateCoursePage.css";

export default function CreateCoursePage() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [courseForm, setCourseForm] = useState({ title: "", description: "", category: "" });
  const [createdCourse, setCreatedCourse] = useState(null);
  const [curriculum, setCurriculum] = useState([]);
  const [videoForm, setVideoForm] = useState({ videoId: "", sequenceOrder: "" });
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  const handleCourseCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const course = await createCourse({ ...courseForm, instructorId: user.id });
      setCreatedCourse(course);
      setStep(2);
    } catch {
      setStatus({ type: "error", msg: "Failed to create course." });
    }
    setLoading(false);
  };

  const handleAddVideo = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addVideoToCourse(createdCourse.id, {
        videoId: parseInt(videoForm.videoId),
        sequenceOrder: parseInt(videoForm.sequenceOrder),
      });
      const updated = await getCourseCurriculum(createdCourse.id);
      setCurriculum(updated);
      setVideoForm({ videoId: "", sequenceOrder: "" });
      setStatus({ type: "success", msg: "Video added!" });
    } catch {
      setStatus({ type: "error", msg: "Failed to add video." });
    }
    setLoading(false);
  };

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper cc-main">
        <div className="cc-header animate-fade-up">
          <h1 className="cc-title">Create a Course</h1>
          <p className="cc-sub">Build a structured learning path for your students</p>
        </div>

        <div className="cc-steps animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className={`cc-step ${step >= 1 ? "active" : ""}`}>
            <span className="cc-step-num">1</span>
            <span>Course Details</span>
          </div>
          <div className="cc-step-divider" />
          <div className={`cc-step ${step >= 2 ? "active" : ""}`}>
            <span className="cc-step-num">2</span>
            <span>Add Videos</span>
          </div>
        </div>

        {step === 1 && (
          <form className="cc-form card animate-fade-up" onSubmit={handleCourseCreate}>
            <h2 className="cc-form-title">Course Information</h2>
            <div className="form-field">
              <label>Course Title *</label>
              <input
                placeholder="e.g. Mastering React in 2024"
                value={courseForm.title}
                onChange={(e) => setCourseForm((p) => ({ ...p, title: e.target.value }))}
                required
              />
            </div>
            <div className="form-field">
              <label>Description</label>
              <textarea
                rows={3}
                placeholder="What will students gain from this course?"
                value={courseForm.description}
                onChange={(e) => setCourseForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>
            <div className="form-field">
              <label>Category *</label>
              <select
                value={courseForm.category}
                onChange={(e) => setCourseForm((p) => ({ ...p, category: e.target.value }))}
                required
              >
                <option value="">Select a category</option>
                <option value="Programming">Programming</option>
                <option value="Data Science">Data Science</option>
                <option value="Design">Design</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Science">Science</option>
                <option value="Other">Other</option>
              </select>
            </div>
            {status.msg && <div className={`cc-alert ${status.type}`}>{status.msg}</div>}
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Creating..." : "Create Course & Continue →"}
            </button>
          </form>
        )}

        {step === 2 && createdCourse && (
          <div className="cc-step2 animate-fade-up">
            <div className="cc-course-banner card">
              <div className="cc-banner-info">
                <span className="tag">{createdCourse.category}</span>
                <h3>{createdCourse.title}</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 13 }}>Course ID: #{createdCourse.id}</p>
              </div>
              <span className="badge badge-green">Created ✓</span>
            </div>

            <div className="cc-add-video card">
              <h2 className="cc-form-title">Add Video to Curriculum</h2>
              <form className="cc-video-form" onSubmit={handleAddVideo}>
                <div className="form-field">
                  <label>Video ID *</label>
                  <input
                    type="number"
                    placeholder="Enter the Video ID"
                    value={videoForm.videoId}
                    onChange={(e) => setVideoForm((p) => ({ ...p, videoId: e.target.value }))}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Sequence Order *</label>
                  <input
                    type="number"
                    placeholder="e.g. 1, 2, 3..."
                    value={videoForm.sequenceOrder}
                    onChange={(e) => setVideoForm((p) => ({ ...p, sequenceOrder: e.target.value }))}
                    required
                  />
                </div>
                {status.msg && <div className={`cc-alert ${status.type}`}>{status.msg}</div>}
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? "Adding..." : "+ Add Video"}
                </button>
              </form>
            </div>

            {curriculum.length > 0 && (
              <div className="cc-curriculum card">
                <h3 className="cc-form-title">Curriculum ({curriculum.length} videos)</h3>
                <div className="cc-curriculum-list">
                  {curriculum.sort((a, b) => a.sequenceOrder - b.sequenceOrder).map((item) => (
                    <div key={item.id} className="cc-curriculum-item">
                      <span className="cc-seq-num">{item.sequenceOrder}</span>
                      <span className="cc-video-id">Video #{item.videoId}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
