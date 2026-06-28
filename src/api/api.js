import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000
});


api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;

    const lang = (localStorage.getItem('oxuaz-lang') || 'AZ').toLowerCase();
    config.headers['Accept-Language'] = lang;
    config.params = { ...config.params, lang };

    return config;
});
