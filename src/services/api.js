import axios from "axios";

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    params: {
        api_key: "d85a8b1da6c0190bf4286556bf5f91b0",
        language: "pt-BR",
        page: 1
    }
});

export default api;