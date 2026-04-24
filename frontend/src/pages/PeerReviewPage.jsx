import { useState } from "react";
import { submitReview, getBayesianScore } from "../services/apiService";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import "./PeerReviewPage.css";

export default function PeerReviewPage() {
  const { user } = useAuth();
  const [reviewForm, setReviewForm] = useState({ submissionId: "", score: "", feedback: "" });
  const [scoreQuery, setScoreQuery] = useState("");
  const [bayesianScore, setBayesianScore] = useState(null);
  const [status, setStatus] = useState({ type: "", msg: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", msg: "" });
    try {
      await submitReview({
        submissionId: parseInt(reviewForm.submissionId),
        reviewerId: user.id,
        score: parseInt(reviewForm.score),
        feedback: reviewForm.feedback,
      });
      setStatus({ type: "success", msg: "Review submitted successfully!" });
      setReviewForm({ submissionId: "", score: "", feedback: "" });
    } catch {
      setStatus({ type: "error", msg: "Failed to submit review." });
    }
    setLoading(false);
  };

  const handleFetchScore = async (e) => {
    e.preventDefault();
    if (!scoreQuery) return;
    try {
      const score = await getBayesianScore(scoreQuery);
      setBayesianScore(score);
    } catch {
      setBayesianScore(null);
    }
  };

  const stars = (score) => {
    const filled = Math.round(score);
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={`star ${i < filled ? "filled" : ""}`}>★</span>
    ));
  };

  return (
    <div className="page-root">
      <Navbar />
      <main className="page-wrapper pr-main">
        <div className="pr-header animate-fade-up">
          <h1 className="pr-title">Peer Review</h1>
          <p className="pr-sub">Score student submissions using the Bayesian rating algorithm</p>
        </div>

        <div className="pr-grid animate-fade-up" style={{ animationDelay: "0.1s" }}>
          <div className="pr-left">
            <form className="card pr-form" onSubmit={handleSubmit}>
              <h2 className="pr-form-title">Submit a Review</h2>

              <div className="form-field">
                <label>Submission ID *</label>
                <input
                  type="number"
                  placeholder="Enter submission ID"
                  value={reviewForm.submissionId}
                  onChange={(e) => setReviewForm((p) => ({ ...p, submissionId: e.target.value }))}
                  required
                />
              </div>

              <div className="form-field">
                <label>Score (1–5) *</label>
                <div className="score-selector">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`score-btn ${parseInt(reviewForm.score) === n ? "selected" : ""}`}
                      onClick={() => setReviewForm((p) => ({ ...p, score: n }))}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-field">
                <label>Feedback</label>
                <textarea
                  rows={4}
                  placeholder="Write constructive feedback for the student..."
                  value={reviewForm.feedback}
                  onChange={(e) => setReviewForm((p) => ({ ...p, feedback: e.target.value }))}
                />
              </div>

              {status.msg && <div className={`pr-alert ${status.type}`}>{status.msg}</div>}

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit Review →"}
              </button>
            </form>
          </div>

          <div className="pr-right">
            <form className="card pr-score-lookup" onSubmit={handleFetchScore}>
              <h2 className="pr-form-title">Bayesian Score Lookup</h2>
              <p className="pr-score-desc">Fetch the computed Bayesian average score for any submission.</p>
              <div className="form-field">
                <label>Submission ID</label>
                <input
                  type="number"
                  placeholder="Enter submission ID"
                  value={scoreQuery}
                  onChange={(e) => setScoreQuery(e.target.value)}
                />
              </div>
              <button type="submit" className="btn btn-ghost">Look up Score</button>

              {bayesianScore !== null && (
                <div className="bayesian-result">
                  <div className="bayesian-stars">{stars(bayesianScore)}</div>
                  <div className="bayesian-value">{bayesianScore.toFixed(3)}</div>
                  <p className="bayesian-label">Bayesian Score / 5.0</p>
                  <div className="bayesian-bar-track">
                    <div className="bayesian-bar-fill" style={{ width: `${(bayesianScore / 5) * 100}%` }} />
                  </div>
                </div>
              )}
            </form>

            <div className="card pr-algo-card">
              <h3 className="pr-form-title">How it works</h3>
              <p className="pr-algo-desc">
                The Bayesian Average prevents gaming by blending each submission's actual score with the platform's global mean.
                Submissions with fewer reviews are pulled toward the mean (C = 3.0) until enough data accumulates (m = 5 reviews).
              </p>
              <div className="pr-algo-formula">
                Score = (v/(v+m)) × R + (m/(v+m)) × C
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
