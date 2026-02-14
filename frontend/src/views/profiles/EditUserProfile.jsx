import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import cover from "../../assets/images/cover.png";
import profile from "../../assets/images/default-profile.jpg";
import apiClient from "../../services/apiClient";

export default function UserProfile() {
    const [userData, setUserData] = useState({});
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const navigate = useNavigate();

    // Get Token & User ID
    const token  = sessionStorage.getItem("authToken");
    const userId = sessionStorage.getItem("userId");

    useEffect(() => {

        if (!token || !userId) {
            navigate("/auth/login");
            return;
        }

        const fetchUserProfile = async () => {
            try {
                const response = await apiClient.get(`/profile`, {
                    headers: { Authorization: `Bearer ${token}` },
                });

                if (response.data.user) {
                    setUserData(response.data.user);
                    setFormData(response.data.user);
                    setLoading(false);
                } else {
                    setError("No user data found.");
                }
            } catch (err) {
                console.error("Error fetching user data:", err);
                setError("Failed to fetch user data.");
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, [userId, token, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            const response = await apiClient.put(`/users/${formData.id}`, formData);

            console.log("Update Response:", response.data);
            if (response.data.user) {
                setUserData(response.data.user);
                setSuccess("Profile updated successfully!");
            } else {
                setError("Failed to update profile.");
            }
        } catch (err) {
            console.error("Error updating profile:", err);
            setError("Failed to update profile. Please try again.");
        }
    };

    const renderField = (label, name, value, type = "text") => (
        <div className="mt-2 ml-10">
            <h1 className="font-bold ml-4">{label}</h1>
            <input
                type={type}
                name={name}
                className="ml-4 mt-2 w-96 p-2 text-gray-700 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-600"
                value={value || ""}
                onChange={handleChange}
            />
        </div>
    );

    if (loading) return <div className="text-center text-lg">Loading...</div>;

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
                    <h1 className="mt-5 ml-44 text-xl font-bold">{formData?.usertype || "Anoynomous"}</h1>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white shadow-sm rounded-2xl mt-2 font-sans p-6">
                <div className="border-b-2 mb-5">
                    <h1 className="text-xl font-bold">My Profile</h1>
                </div>

                {/* Success & Error Messages */}
                {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4">{error}</div>}
                {success && <div className="bg-green-100 text-green-600 p-3 rounded mb-4">{success}</div>}

                {Object.keys(formData).length > 0 ? (
                    <div className="grid grid-cols-2 gap-4">
                        {renderField("First Name", "firstname", formData.firstname)}
                        {renderField("Last Name", "lastname", formData.lastname)}
                        {renderField("User Name", "username", formData.username)}
                        {renderField("Gender", "gender", formData.gender)}
                        {renderField("Email", "email", formData.email, "email")}
                        {renderField("Phone Number", "phone", formData.phone, "tel")}
                        {renderField("Date Of Birth", "dob", formData.dob, "date")}
                        {renderField("Department", "department", formData.department)}
                        {renderField("Role", "role", formData.role)}
                    </div>
                ) : (
                    <p className="text-center text-gray-800">No user data found.</p>
                )}

                <div className="flex justify-end mt-6">
                    <button
                        type="submit"
                        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-65"
                        disabled={Object.keys(formData).length === 0}
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
}
