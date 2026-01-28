import { useAuth } from "../context/AuthContext";

export default function HomePage() {
    const { user } = useAuth();

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
            <div className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-sm border">
                <h1 className="text-2xl font-semibold mb-2">
                    {user ? "Welcome back 👋" : "Authentication System"}
                </h1>

                <p className="text-gray-600 mb-6">
                    {user
                        ? "Here is your account overview."
                        : "Login or create an account to continue."}
                </p>

                {user && (
                    <div className="space-y-2 text-sm">
                        <div>
                            <strong>Name:</strong> {user.name}
                        </div>
                        <div>
                            <strong>Email:</strong> {user.email}
                        </div>
                        <div>
                            <strong>Gender:</strong> {user.gender}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
