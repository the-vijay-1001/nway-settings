import { api } from "./api";

export async function ApiCall({
    url,
    method = "GET",
    data = null,
    params = {},
    auth = true,
    headers = {},
}) {

    const userData = localStorage.getItem("userdata");
    const parsed = userData ? JSON.parse(userData) : null;

    const token = parsed?.token;
    const user = parsed?.user;

    if (auth && token && user) {
        headers.Authorization = `Bearer ${token}`;
        headers["X-User"] = user;
    }

    try {
        const response = await api({
            url,
            method,
            data,
            params,
            headers,
        });

        return response.data;

    } catch (error) {

        console.log("API Error:", error.response || error);

        return error.response?.data || {
            status: "failed",
            msg: error.message,
        };
    }
}