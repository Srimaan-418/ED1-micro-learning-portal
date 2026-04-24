import { useState } from "react";
import { getCourseAnalytics } from "../services/apiService";
import Navbar from "../components/Navbar";
import "./AnalyticsPage.css";

export default function AnalyticsPage() {
  const [courseId, setCourseId] = useState("");
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetch = async (e) => {
    e.preventDefault();
    if (!courseId) return;
    setLoading(true);
    setError("");
    setAnalytics(null);
    try {
      const data = await getCourseAnalytics(courseId);
      setAnalytics(data);
    } catch {
      setError("Could not load analytics. Check the Course ID.");
    }
    setLoading(false);
  };

  const completionRate = analytics
    ? analytics.totalStudents > 0
      ? ((analytics.totalCompletedVideos / analytics.totalStudents) * 100).toFixed(1)
      : 0
    : 0;

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper analytics-main">
        <div className="analytics-header animate-fade-up">
          <h1 className="analytics-title">Course Analytics</h1>
          <p className="analytics-sub">Track student engagement, completion rates, and Bayesian course scores</p>
        </div>

        <form className="analytics-search card animate-fade-up" style={{ animationDelay: "0.1s" }} onSubmit={handleFetch}>
          <div className="analytics-search-inner">
            <div className="form-field" style={{ flex: 1 }}>
              <label>Course ID</label>
              <input
                type="number"
                placeholder="Enter a course ID (e.g. 1)"
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary analytics-btn" disabled={loading}>
              {loading ? "Loading..." : "Fetch Analytics"}
            </button>
          </div>
          {error && <p className="analytics-error">{error}</p>}
        </form>

        {analytics && (
          <div className="analytics-results animate-fade-up">
            <div className="analytics-kpi-grid">
              <div className="kpi-card card">
                <span className="kpi-label">Total Students</span>
                <span className="kpi-value">{analytics.totalStudents}</span>
                <span className="kpi-desc">enrolled in this course</span>
              </div>
              <div className="kpi-card card">
                <span className="kpi-label">Completed Videos</span>
                <span className="kpi-value" style={{ color: "var(--green)" }}>{analytics.totalCompletedVideos}</span>
                <span className="kpi-desc">across all students</span>
              </div>
              <div className="kpi-card card">
                <span className="kpi-label">Avg. Course Score</span>
                <span className="kpi-value" style={{ color: "var(--amber)" }}>{analytics.averageCourseScore.toFixed(2)}</span>
                <span className="kpi-desc">Bayesian average (out of 5)</span>
              </div>
              <div className="kpi-card card">
                <span className="kpi-label">Est. Completion Rate</span>
                <span className="kpi-value" style={{ color: "var(--accent-bright)" }}>{completionRate}%</span>
                <span className="kpi-desc">videos per student ratio</span>
              </div>
            </div>

            <div className="analytics-score-card card">
              <div className="score-header">
                <h3>Bayesian Score Breakdown</h3>
                <span className="badge badge-amber">Formula Applied</span>
              </div>
              <p className="score-formula">
                Score = (v / (v + m)) × R + (m / (v + m)) × C
              </p>
              <div className="score-legend">
                <div className="score-legend-item"><strong>v</strong> = number of peer reviews</div>
                <div className="score-legend-item"><strong>R</strong> = average rating from reviews</div>
                <div className="score-legend-item"><strong>m</strong> = minimum reviews threshold (5)</div>
                <div className="score-legend-item"><strong>C</strong> = global mean score (3.0)</div>
              </div>
              <div className="score-bar-wrap">
                <div className="score-bar-label">
                  <span>Score: {analytics.averageCourseScore.toFixed(2)} / 5.0</span>
                </div>
                <div className="score-bar-track">
                  <div
                    className="score-bar-fill"
                    style={{ width: `${(analytics.averageCourseScore / 5) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
