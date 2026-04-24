const BASE_URL = "http://localhost:8080/api/courses";

export const createCourse = async (course) => {
  const res = await fetch(`${BASE_URL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(course),
  });
  return res.json();
};

export const addVideoToCourse = async (courseId, courseVideo) => {
  const res = await fetch(`${BASE_URL}/${courseId}/add-video`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(courseVideo),
  });
  return res.json();
};

export const getCourseCurriculum = async (courseId) => {
  const res = await fetch(`${BASE_URL}/${courseId}/curriculum`);
  return res.json();
};
