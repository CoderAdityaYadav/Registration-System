import { axiosInstance } from "../config/axios";

export async function login(loginData) {
    try {
        const res = await axiosInstance.post("/auth/login", loginData);
        return res.data;
    } catch (error) {
        throw error.response?.data || { message: "User Login failed" };
    }
}

export async function signup(signupData) {
    try {
        const res = await axiosInstance.post("/auth/signup", signupData);
        return res.data;
    } catch (error) {
        throw error.response?.data || { message: "User signup failed" };
    }
}

export async function me() {
    try {
        const res = await axiosInstance.get("/auth/me");
        return res.data;
    } catch (error) {
        throw error.response?.data || { message: "Fetching User Data failed" };
    }
}

export async function logout() {
    try {
        const res = await axiosInstance.post("/auth/logout");
        return res.data;
    } catch (error) {
        throw error.response?.data || { message: "Logout failed" };
    }
}