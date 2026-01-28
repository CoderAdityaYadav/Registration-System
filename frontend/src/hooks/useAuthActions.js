import * as authService from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function useAuthActions() {
    const {setUser} = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function handleSignup(data) {
        setLoading(true);
        setError(null);
        try {
            const res = await authService.signup(data);
            if (res.success) {
                const userResponse = await authService.me();
                setUser(userResponse.user);
                navigate("/profile");
                return { success: true, data: userResponse.user };
            }
        } catch (error) {
            const errorMessage = error.message || "User Signup Failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }

    async function handleLogin(data) {
        setLoading(true);
        setError(null);
        try {
            const res = await authService.login(data);
            if (res.success) {
                const userResponse = await authService.me();
                setUser(userResponse.user);
                navigate("/profile");
                return { success: true, data: userResponse.user };
            }
        } catch (error) {
            const errorMessage = error.message || "User Login failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }

    async function handleLogout() {
        setLoading(true);
        setError(null);
        try {
            await authService.logout();
            setUser(null);
            navigate("/login");
            return { success: true };
        } catch (err) {
            const errorMessage = err.message || "Logout failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }

    function clearError() {
        setError(null);
    }

    return {
        handleLogin,
        handleSignup,
        handleLogout,
        clearError,
        loading,
        error,
    };
}