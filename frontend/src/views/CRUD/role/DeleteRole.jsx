import React, { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import apiClient from "../../../services/apiClient"; // Ensure apiClient is correctly imported

export default function DeleteRole() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [role, setRole] = useState({});

  // Fetch role data to show confirmation details
  useState(() => {
    apiClient
      .get(`/roles/${id}`)
      .then((res) => {
        setRole(res.data); // Assuming the response data contains the role details
      })
      .catch((err) => {
        console.log('Error fetching role data:', err);
      });
  }, [id]);

  const handleDelete = (event) => {
    event.preventDefault();

    apiClient
      .delete(`/roles/${id}`)
      .then(() => {
        navigate('/admin/users-role'); // Redirect after successful delete
      })
      .catch((err) => {
        console.log('Error deleting role:', err);
        if (err.response) {
          console.log('Server response:', err.response.data); // Check server-side response
        }
      });
  };

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>តួនាទី / លុប</p>
        </div>

        {/* Content Area with Cards */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
            <div className="bg-white p-6 rounded-lg w-[25%] mx-4 shadow-lg h-[25%]">
              <h3 className="text-lg mb-2 text-center font-suwannaphum">លុបតួនាទី</h3>
              <form onSubmit={handleDelete} className="space-y-4">
                <div>
                  <h6 className="pt-3 font-suwannaphum text-md">
                    តើអ្នកប្រាកដថាចង់លុបតួនាទីនេះទេ?
                  </h6>
                  <p className="text-sm text-gray-500">
                    Role Name: {role.name}
                    {/* You can display more details if needed */}
                  </p>
                </div>

                <div className="flex justify-end space-x-2 pt-3">
                  <Link to="/admin/users-role">
                    <button
                      type="button"
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition font-suwannaphum text-md"
                    >
                      ថយក្រោយ
                    </button>
                  </Link>

                  <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-suwannaphum text-md"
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
