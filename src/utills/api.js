import axios from "axios";

export const api = axios.create({
    baseURL: "http://192.168.1.212:5058/api", // 👈 your base URL
    timeout: 60000,
    headers: {
        "Content-Type": "application/json",
    },
});