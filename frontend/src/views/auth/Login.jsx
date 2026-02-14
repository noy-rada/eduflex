import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../../services/apiClient";
import eduflexlogo from "../../assets/images/EduFlex-logo.png";

export default function Login() {
    const [login, setLogin] = useState(""); // Renamed to "login" for email/username
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        sessionStorage.clear(); // Clear previous session
    }, []);

    const validateInput = () => {
        if (!login.trim()) {
            alert("Please enter your username or email.");
            return false;
        }
        if (!password.trim()) {
            alert("Please enter your password.");
            return false;
        }
        return true;
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validateInput()) return;

        try {
            const response = await apiClient.post("/login", {
                login, // Send as "login" (email or username)
                password,
            });

            const { token, user } = response.data;

            // Store token and user details (Do NOT store password)
            sessionStorage.setItem("authToken", token);
            sessionStorage.setItem("username", user.username || user.email);
            sessionStorage.setItem("userId", user.id);

            navigate("/welcome");
        } catch (error) {
            alert(error.response?.data?.message || "Login failed. Please try again.");
        }
    };

    return (
        <div className="flex justify-center items-center h-screen p-4">
            <div className="w-full max-w-sm p-6 bg-white rounded-lg shadow-lg">
                <div className="flex justify-center mb-6">
                    <img src={eduflexlogo} alt="EduFlex Logo" className="h-32" />
                </div>
                <form onSubmit={handleLogin}>
                    <div className="mb-4">
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="login">
                            Username or Email <span className="text-red-600">*</span>
                        </label>
                        <input
                            id="login"
                            type="text"
                            value={login}
                            onChange={(e) => setLogin(e.target.value)}
                            className="w-full px-3 py-2 border border-blue-800 rounded focus:ring focus:ring-blue-300"
                            placeholder="Enter username or email"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="password">
                            Password <span className="text-red-600">*</span>
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-blue-800 rounded focus:ring focus:ring-blue-300"
                            placeholder="Enter password"
                        />
                    </div>
                    <div className="flex justify-center">
                        <button
                            type="submit"
                            className="bg-blue-800 text-white px-4 py-2 rounded hover:bg-blue-600 w-full"
                        >
                            Login
                        </button>
                    </div>
                </form>
                <p className="mt-4 text-sm text-center">
                    Forgot your password?{" "}
                    <Link to="/auth/forgot-password" className="text-blue-500 hover:underline">
                        Click here
                    </Link>
                </p>
            </div>
        </div>
    );
}
