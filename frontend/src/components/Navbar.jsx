import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useAuthActions } from "../hooks/useAuthActions";

export default function Navbar() {
    const { user } = useAuth();
    const { handleLogout, loading } = useAuthActions();

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-xl font-semibold tracking-tight">
                    Auth<span className="text-indigo-600">Flow</span>
                </Link>

                <div className="flex items-center gap-4">
                    {!user ? (
                        <>
                            <Link
                                to="/login"
                                className="text-sm text-gray-600 hover:text-black">
                                Login
                            </Link>
                            <Link
                                to="/signup"
                                className="text-sm px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">
                                Sign up
                            </Link>
                        </>
                    ) : (
                        <>
                            <span className="text-sm text-gray-700">
                                Hi,{" "}
                                <span className="font-medium">{user.name}</span>
                            </span>
                            <button
                                onClick={handleLogout}
                                disabled={loading}
                                className="text-sm px-4 py-2 rounded-lg border hover:bg-gray-100 transition">
                                Logout
                            </button>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}