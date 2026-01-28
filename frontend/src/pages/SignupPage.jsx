import { useState } from "react";
import { useAuthActions } from "../hooks/useAuthActions";
import { Link } from "react-router-dom";

export default function SignupPage() {
    const { handleSignup, loading, error } = useAuthActions();
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        gender: "Male",
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        await handleSignup(form);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-sm border">
                <h2 className="text-2xl font-semibold mb-1">Create account</h2>
                <p className="text-sm text-gray-500 mb-6">
                    It takes less than a minute
                </p>

                {error && (
                    <div className="mb-4 text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        name="name"
                        placeholder="Full name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />

                    <select
                        name="gender"
                        value={form.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-indigo-500">
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>

                    <button
                        disabled={loading}
                        className="w-full py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition">
                        {loading ? "Creating..." : "Create account"}
                    </button>
                </form>

                <p className="text-sm text-gray-600 mt-6 text-center">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-indigo-600 hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}
