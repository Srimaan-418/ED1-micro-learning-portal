import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080'
});

api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('ml_user'));
    if (user && user.username) {
        config.headers['X-User-Name'] = user.username;
        config.headers['X-User-Role'] = user.role;
    }
    return config;
});

export default api;