import axios from "axios";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: "41fa9c031f6995b8c8b050d83db32024",
    language: "pt-BR",
  },
});

export default api;
