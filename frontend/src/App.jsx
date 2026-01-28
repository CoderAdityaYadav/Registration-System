import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/HomePage";
import Login from "./pages/LoginPage";
import Signup from "./pages/SignupPage";
import ProtectedRoute from "./config/ProtectedRoute";

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <h2>Profile Page</h2>
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}