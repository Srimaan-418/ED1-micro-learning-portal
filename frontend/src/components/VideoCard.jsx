import "./VideoCard.css";

export default function VideoCard({ video, watched, onClick }) {
  return (
    <div className={`video-card ${watched ? "watched" : ""}`} onClick={() => onClick(video)}>
      <div className="video-card-thumb">
        <div className="video-thumb-inner">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="5 3 19 12 5 21 5 3" fill="currentColor" strokeLinejoin="round"/></svg>
        </div>
        {watched && (
          <div className="video-card-watched-tag">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
            Watched
          </div>
        )}
      </div>
      <div className="video-card-body">
        <h4 className="video-card-title">{video.title}</h4>
        <p className="video-card-desc">{video.description}</p>
        {video.tags && (
          <div className="video-card-tags">
            {video.tags.split(",").slice(0, 3).map((t) => <span key={t} className="tag">{t.trim()}</span>)}
          </div>
        )}
      </div>
    </div>
  );
}
