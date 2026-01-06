import axios from "axios";

export const apiDex = axios.create({
  baseURL: "https://api.mangadex.org",
  timeout: 10000,
});

export const apiDexImg = axios.create({
  baseURL: "https://uploads.mangadex.org/covers",
  timeout: 10000,
});

export const apiJk = axios.create({
  baseURL: "https://api.jikan.moe/v4",
  timeout: 10000,
});

apiDex.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);
