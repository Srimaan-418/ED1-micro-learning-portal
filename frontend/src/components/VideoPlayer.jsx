import { useState, useEffect, useRef } from "react";
import { getVideoStreamUrl } from "../services/videoService";
import { markAsWatched, askQuestion, getQuestionsForVideo } from "../services/apiService";
import { useAuth } from "../context/AuthContext";
import "./VideoPlayer.css";

export default function VideoPlayer({ video, onWatched }) {
  const { user } = useAuth();
  const videoRef = useRef(null);
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");
  const [currentTime, setCurrentTime] = useState(0);
  const [watched, setWatched] = useState(false);

  useEffect(() => {
    if (video?.id) {
      getQuestionsForVideo(video.id).then(setQuestions).catch(() => {});
    }
  }, [video?.id]);

  const handleTimeUpdate = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setCurrentTime(Math.floor(vid.currentTime));
    if (!watched && vid.currentTime / vid.duration > 0.8) {
      setWatched(true);
      markAsWatched(user.id, video.id).then(() => onWatched && onWatched(video.id));
    }
  };

  const handleAskQuestion = async () => {
    if (!questionText.trim()) return;
    const q = await askQuestion({
      videoId: video.id,
      studentId: user.id,
      questionText,
      timestampSeconds: currentTime,
    });
    setQuestions((prev) => [...prev, q]);
    setQuestionText("");
  };

  const formatTime = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  if (!video) return null;

  return (
    <div className="video-player-wrap">
      <div className="video-container">
        <video
          ref={videoRef}
          src={getVideoStreamUrl(video.id)}
          controls
          onTimeUpdate={handleTimeUpdate}
          className="video-el"
        />
        {watched && (
          <div className="watched-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
            Marked as watched
          </div>
        )}
      </div>

      <div className="video-meta">
        <h2 className="video-title">{video.title}</h2>
        <p className="video-desc">{video.description}</p>
        {video.tags && (
          <div className="video-tags">
            {video.tags.split(",").map((t) => <span key={t} className="tag">{t.trim()}</span>)}
          </div>
        )}
      </div>

      {user?.role === "STUDENT" && (
        <div className="forum-section card">
          <h3 className="forum-title">Questions & Discussion</h3>
          <div className="ask-box">
            <div className="timestamp-pill">@ {formatTime(currentTime)}</div>
            <textarea
              rows={2}
              placeholder="Ask about this moment in the video..."
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
            />
            <button className="btn btn-primary" onClick={handleAskQuestion}>Post Question</button>
          </div>

          <div className="questions-list">
            {questions.length === 0 ? (
              <p className="no-questions">Be the first to ask a question!</p>
            ) : (
              questions.map((q) => (
                <div key={q.id} className="question-item">
                  <div className="question-time">{formatTime(q.timestampSeconds)}</div>
                  <p className="question-text">{q.questionText}</p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
