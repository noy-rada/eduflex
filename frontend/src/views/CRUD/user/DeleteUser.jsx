import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import apiClient from "../../../services/apiClient"; // Import your custom API client

export default function DeleteUser() {
  const [user, setUser] = useState(null); // Store user data
  const { id } = useParams(); // Get user ID from URL params
  const navigate = useNavigate(); // Hook for navigation

  // Fetch user data by ID when component mounts
  useEffect(() => {
    apiClient
      .get(`/users/${id}`) // Use apiClient to fetch user by id
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.log("Error fetching user:", err);
        // You might want to display an error message to the user
      });
  }, [id]);

  // Handle delete user
  const handleDelete = (event) => {
    event.preventDefault();
    apiClient
      .delete(`/users/${id}`) // Use apiClient to delete user
      .then(() => {
        navigate("/admin/users"); // Redirect to users list after deletion
      })
      .catch((err) => {
        console.log("Error deleting user:", err);
        // Optionally, show a user-friendly error message
      });
  };

  if (!user) {
    return <div>Loading user data...</div>; // Show loading while fetching user data
  }

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>អ្នកប្រើប្រាស់ / លុប</p>
        </div>

        {/* Content Area with Cards */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
            <div className="bg-white p-10 rounded-lg w-[33%] mx-4 shadow-lg h-[35%]">
              <h3 className="text-xl mb-4 text-center font-suwannaphum">
                លុបអ្នកប្រើប្រាស់
              </h3>

              <form onSubmit={handleDelete} className="">
                <div>
                  <h6 className="pt-3 font-suwannaphum text-md">
                    តើអ្នកប្រាកដថាចង់លុបអ្នកប្រើប្រាស់នេះទេ?
                  </h6>
                  {/* Display user info */}

                  <p className="text-gray-500 font-suwannaphum mt-3">
                    <strong>ឈ្មោះអ្នកប្រើប្រាស់:</strong> {user.username}
                  </p>
                  <p className="text-gray-500 font-suwannaphum mt-2">
                    <strong>ដេប៉ាឌឺម៉ង់:</strong> {user.department}
                  </p>
                  <p className="text-gray-500 font-suwannaphum mt-2">
                    <strong>តួនាទី:</strong> {user.role}
                  </p>
                </div>

                <div className="flex justify-end space-x-4 pt-6">
                  <Link to={"/admin/users"}>
                    <button className="bg-gray-300 text-gray-700 px-6 py-3 rounded hover:bg-gray-400 transition font-suwannaphum text-md">
                      ថយក្រោយ
                    </button>
                  </Link>
                  <button
                    type="submit"
                    className="bg-red-500 text-white px-6 py-3 rounded hover:bg-red-600 font-suwannaphum text-md"
                  >
                    លុប
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
