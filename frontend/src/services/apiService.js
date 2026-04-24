const BASE = "http://localhost:8080/api";

export const markAsWatched = async (userId, videoId) => {
  const res = await fetch(`${BASE}/progress/mark?userId=${userId}&videoId=${videoId}`, { method: "POST" });
  return res.text();
};

export const getUserProgress = async (userId) => {
  const res = await fetch(`${BASE}/progress/user/${userId}`);
  return res.json();
};

export const askQuestion = async (question) => {
  const res = await fetch(`${BASE}/forum/ask`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(question),
  });
  return res.json();
};

export const getQuestionsForVideo = async (videoId) => {
  const res = await fetch(`${BASE}/forum/video/${videoId}`);
  return res.json();
};

export const getUserNotifications = async (userId) => {
  const res = await fetch(`${BASE}/notifications/${userId}`);
  return res.json();
};

export const markNotificationRead = async (notificationId) => {
  await fetch(`${BASE}/notifications/mark-read/${notificationId}`, { method: "PUT" });
};

export const getCourseAnalytics = async (courseId) => {
  const res = await fetch(`${BASE}/analytics/course/${courseId}`);
  return res.json();
};

export const submitReview = async (review) => {
  const res = await fetch(`${BASE}/reviews/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(review),
  });
  return res.json();
};

export const getBayesianScore = async (submissionId) => {
  const res = await fetch(`${BASE}/reviews/score/${submissionId}`);
  return res.json();
};
