import apiClient from "../../../services/apiClient";
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function UpdateUser() {
  const [loading, setLoading] = useState(true); // State for loading
  const [error, setError] = useState(""); // State for error handling
  const { id } = useParams();
  const [values, setValues] = useState({
    firstname: "",
    lastname: "",
    username: "",
    gender: "",
    phone: "",
    email: "",
    password: "",
    department: "",
    role: "",
    status: "",
  });
  const navigate = useNavigate();

  // Fetch user data on component mount
  useEffect(() => {
    apiClient
      .get(`/users/${id}`) // Using apiClient for the GET request
      .then((res) => {
        setValues(res.data); // Set user data to state
        setLoading(false); // Data fetched, stop loading
      })
      .catch((err) => {
        setError("Failed to load user data. Please try again later.");
        setLoading(false); // Stop loading even if there is an error
      });
  }, [id]);

  // Handle form submission to update user data
  const handleUpdate = (event) => {
    event.preventDefault();
    apiClient
      .put(`/users/${id}`, values) // Using apiClient for the PUT request
      .then(() => {
        navigate("/admin/users"); // Navigate to the user list after update
      })
      .catch((err) => {
        setError("Failed to update user. Please try again later.");
      });
  };

  // Show loading message while data is being fetched
  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>អ្នកប្រើប្រាស់ / កែប្រែ</p>
        </div>

        {/* Content Area with Cards */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50 font-sans">
            <div className="bg-white p-6 rounded-lg w-[40%] mx-4 shadow-lg h-auto">
              <h3 className="text-md font-suwannaphum mb-2 text-center">
                កែប្រែអ្នកប្រើប្រាស់
              </h3>

              {/* Display error message if any */}
              {error && (
                <div className="bg-red-200 text-red-800 p-2 rounded mb-4">
                  {error}
                </div>
              )}

              <form onSubmit={handleUpdate} className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium text-gray-700"
                      htmlFor="f_name"
                    >
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="f_name"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.firstname}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          firstname: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  {/*  */}

                  <div>
                    <label
                      className="block text-sm font-medium text-gray-700"
                      htmlFor="l_name"
                    >
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="l_name"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.lastname}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          lastname: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  {/*  */}

                  <div>
                    <label
                      className="block text-sm font-suwannaphum text-gray-700"
                      htmlFor="username"
                    >
                      ឈ្មោះអ្នកប្រើប្រាស់
                    </label>
                    <input
                      type="text"
                      name="username"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.username}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          username: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  {/*  */}
                  <div>
                    <label
                      className="block text-sm font-suwannaphum text-gray-700"
                      htmlFor="gender"
                    >
                      ភេទ
                    </label>
                    <select
                      name="gender"
                      value={values.gender}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          gender: e.target.value,
                        }))
                      }
                      required
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  {/*  */}
                  <div>
                    <label
                      className="block text-sm font-medium text-gray-700"
                      htmlFor="Email"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      name="Email"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      placeholder="Email"
                      value={values.email}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          email: e.target.value,
                        }))
                      }
                    />
                  </div>
                  {/*  */}

                  <div>
                    <label
                      className="block text-sm font-medium text-gray-700"
                      htmlFor="password"
                    >
                      Password *
                    </label>
                    <input
                      type="password"
                      name="password"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.password}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          password: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  {/*  */}
                  <div>
                    <label
                      className="block text-sm font-medium text-gray-700"
                      htmlFor="password"
                    >
                      Password *
                    </label>
                    <input
                      type="password"
                      name="password"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.password}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          password: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>
                  {/*  */}

                  <div>
                    <label
                      className="block text-sm font-suwannaphum text-gray-700"
                      htmlFor="Phone"
                    >
                      លេខ ទូរស័ព្ទ
                    </label>
                    <input
                      type="tel"
                      name="Phone"
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.phone}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          phone: e.target.value,
                        }))
                      }
                    />
                  </div>

                  {/*  */}

                  <div>
                    <label
                      className="block text-gray-700 font-suwannaphum text-sm mb-1"
                      htmlFor="department"
                    >
                      ដេប៉ាឌឺម៉ង់
                    </label>
                    <input
                      type="text"
                      name="department"
                      className="w-full p-2 border border-gray-300 form-control rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.department}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          department: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  {/*  */}

                  <div>
                    <label
                      className="block text-gray-700 font-suwannaphum text-sm  mb-1"
                      htmlFor="role"
                    >
                      តួនាទី
                    </label>
                    <input
                      type="text"
                      name="role"
                      className="w-full p-2 border border-gray-300 form-control rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={values.role}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          role: e.target.value,
                        }))
                      }
                      required
                    />
                  </div>

                  {/*  */}

                  <div>
                    <label
                      className="block text-sm font-suwannaphum text-gray-700"
                      htmlFor="Status"
                    >
                      សកម្មភាព *
                    </label>
                    <select
                      name="Status"
                      value={values.status}
                      onChange={(e) =>
                        setValues((prevState) => ({
                          ...prevState,
                          status: e.target.value,
                        }))
                      }
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                {/*  */}

                <div className="flex justify-end space-x-2 font-suwannaphum text-sm ">
                  <Link to={"/admin/users"}>
                    <button className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition">
                      ថយក្រោយ
                    </button>
                  </Link>

                  <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 btn btn-success"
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
