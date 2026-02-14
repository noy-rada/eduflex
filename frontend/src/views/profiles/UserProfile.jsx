import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import cover from "../../assets/images/cover.png";
import profile from "../../assets/images/default-profile.jpg";
import apiClient from "../../services/apiClient"; 

export default function UserProfile() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
    const [userData, setUserData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = sessionStorage.getItem("authToken");

        // If no token, redirect to login
        if (!token) {
            setIsAuthenticated(false);
            setTimeout(() => navigate("/auth/login"), 2000);
            return;
        }

        // Fetch user profile with token
        apiClient
            .get("/profile", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => {
                setUserData(res.data.user);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching user data:", err);
                setError("Error fetching user data. Please log in again.");
                setLoading(false);
                sessionStorage.clear();
                setTimeout(() => navigate("/auth/login"), 2000);
            });
    }, [navigate]);

    const renderField = (label, value) => (
        <div className="mt-2 ml-10">
            <h1 className="font-bold ml-4">{label}</h1>
            <input
                type="text"
                className="ml-4 mt-2 w-96 p-2 text-gray-500 border-gray-300 rounded focus:outline-none focus:ring-indigo-900"
                value={value || ""}
                readOnly
            />
        </div>
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    if (!isAuthenticated) {
        return (
          <div className="flex justify-center items-center h-screen bg-gray-50">
            <div className="bg-white shadow-lg rounded-lg p-8 text-center border border-red-200">
              <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
              <p className="text-gray-700 mt-2">You need to log in to access this page.</p>
              <p className="text-sm text-gray-500 mt-1 animate-pulse">Redirecting to login...</p>
            </div>
          </div>
        );    
    }

    return (
        <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
            <div className="text-md mb-3">
                <p>អ្នកប្រើប្រាស់</p>
            </div>
            <div className="bg-white shadow-sm rounded-2xl mt-2 font-sans relative">
                <div className="h-40 relative">
                    <img className="w-full h-full rounded-t-2xl object-cover" src={cover} alt="Cover" />
                </div>
                <div className="rounded-b-2xl h-36 flex flex-col relative">
                    <img className="w-32 h-32 rounded-full absolute -top-12 left-5 border-4 border-white" src={profile} alt="Profile" />
                    <h1 className="mt-5 ml-44 text-xl font-bold">{userData.usertype}</h1>
                </div>
            </div>
            <div className="bg-white shadow-sm rounded-2xl mt-2 font-sans">
                <div className="border-b-2 ml-4">
                    <h1 className="mt-5 ml-10 mb-5 text-xl font-bold">My Profile</h1>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-7">
                    {renderField("First Name", userData.firstname)}
                    {renderField("Last Name", userData.lastname)}
                    {renderField("User Name", userData.username)}
                    {renderField("Gender", userData.gender)}
                    {renderField("Email", userData.email)}
                    {renderField("Phone Number", userData.phone)}
                    {renderField("Date Of Birth", userData.dob)}
                    {renderField("Department", userData.department)}
                    {renderField("Role", userData.role)}
                </div>
            </div>
        </div>
    );
}
