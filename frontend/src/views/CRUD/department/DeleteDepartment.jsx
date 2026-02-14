import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import apiClient from "../../../services/apiClient";

// component

export default function DeleteDepartment() {
  const { id } = useParams();
  const [department, setDepartment] = useState({});
  const navigate = useNavigate();
  useState(() => {
    apiClient
      .get(`/departments/${id}`)
      .then((res) => {
        setDepartment(res.data);
      })
      .catch((err) => {
        console.log("Error fetching Department data:", err);
      });
  }, [id]);

  const handleDelete = (event) => {
    event.preventDefault();
    apiClient
      .delete(`/departments/${id}`)
      .then(() => {
        navigate("/admin/users-department");
      })
      .catch((err) => {
        console.log("Error deleting Department:", err);
        if (err.response) {
          console.log("Server response:", err.response.data); 
        }
      });
  };
  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>ដេប៉ាឌឺម៉ង់ / លុប</p>
        </div>

        {/* Content Area with Cards */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
            <div className="bg-white p-6 rounded-lg w-[25%] mx-4 shadow-lg h-[25%]">
              <h3 className="text-lg mb-2 text-center font-suwannaphum">
                លុបដេប៉ាឌឺម៉ង់
              </h3>
              <form onSubmit={handleDelete} className="space-y-4">
                <div>
                  <h6 className="pt-3 font-suwannaphum text-md">
                    តើអ្នកប្រាកដថាចង់លុបដេប៉ាឌឺម៉ង់នេះទេ?
                  </h6>
                  <p className="text-sm text-gray-500">
                    Department Name: {department.name}
                    {/* You can display more details if needed */}
                  </p>
                </div>

                <div className="flex justify-end space-x-2 pt-3">
                  <Link to="/admin/users-department">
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
      ;
    </>
  );
}
