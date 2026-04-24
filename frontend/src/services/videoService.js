import api from './api'; 

// Make sure this prefix matches your VideoController mapping! 
// (If your controller is just @RequestMapping("/videos"), remove the "/api" part)
const BASE_URL = "http://localhost:8080/videos";

// 1. Uploads the video using FormData (What we just added)
export const uploadVideo = async (file, title, description, expertUsername) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("description", description);
    formData.append("expertUsername", expertUsername);

    const response = await api.post(`${BASE_URL}/upload`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

// 2. Fetches the list of all available videos for the Dashboard/VideosPage
export const getAllVideos = async () => {
    try {
        const response = await api.get(`${BASE_URL}/all`); 
        return response.data;
    } catch (error) {
        console.error("Error fetching videos:", error);
        throw error;
    }
};

// 3. Generates the direct URL for the React <video> tag to stream the MP4 file
export const getVideoStreamUrl = (videoId) => {
    return `${BASE_URL}/stream/${videoId}`;
};