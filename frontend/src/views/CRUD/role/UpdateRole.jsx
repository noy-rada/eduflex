import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import apiClient from "../../../services/apiClient"; // Ensure apiClient is correctly imported

export default function UpdateRole() {
  const { id } = useParams();
  const [role, setRole] = useState({
    name: "",
    description: "",
  });
  const navigate = useNavigate();

  // Fetch role data
  useEffect(() => {
    apiClient
      .get(`/roles/${id}`)
      .then((res) => {
        setRole(res.data); // Assuming res.data contains the role data
      })
      .catch((err) => {
        console.log("Error fetching role data:", err);
      });
  }, [id]);

  // Handle form submission
  const handleUpdate = (event) => {
    event.preventDefault();

    const updatedRole = {
      name: role.name,
      description: role.description,
    };

    console.log("Payload being sent:", updatedRole);

    apiClient
      .put(`/roles/${id}`, updatedRole)
      .then((res) => {
        console.log(res);
        navigate("/admin/users-role"); // Redirect after successful update
      })
      .catch((err) => {
        console.log("Error:", err);
        if (err.response) {
          console.log("Server response:", err.response.data); // Check server-side response
        }
      });
  };

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>តួនាទី / កែប្រែ</p>
        </div>

        {/* Content Area with Cards */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
            <div className="bg-white p-6 rounded-lg w-[40%] mx-4 shadow-lg h-[50%]">
              <h3 className="text-md mb-2 text-center font-suwannaphum">
                កែប្រែតួនាទី
              </h3>
              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label
                    className="block text-gray-700 font-suwannaphum text-sm mb-1"
                    htmlFor="name"
                  >
                    ឈ្មោះ
                  </label>
                  <input
                    type="text"
                    name="name"
                    className="w-full p-2 border form-control border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={role.name}
                    onChange={(e) =>
                      setRole({ ...role, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    className="block text-gray-700 font-suwannaphum text-sm mb-1"
                    htmlFor="description"
                  >
                    ពិពណ៌នា
                  </label>
                  <textarea
                    name="description"
                    className="w-full h-32 p-2 border border-gray-300 form-control rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={role.description}
                    onChange={(e) =>
                      setRole({ ...role, description: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="flex justify-end space-x-2 mt-4">
                  <Link to="/admin/users-role">
                    <button
                      type="button"
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition font-suwannaphum text-sm"
                    >
                      ថយក្រោយ
                    </button>
                  </Link>

                  <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-suwannaphum text-sm"
                  >
                    កែប្រែ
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
