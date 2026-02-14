import React, { useState, useEffect } from "react";
import Checkbox from "@mui/material/Checkbox";
import CardToolBarUser from "../../../components/ToolBar/CardToolBarUser";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import apiClient from "../../../services/apiClient"; // Your API client setup

export default function ListUser() {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [course, setCourse] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("authToken");

    //If no token, redirect to login
    if (!token) {
      setIsAuthenticated(false);
      setTimeout(() => navigate("/auth/login"), 2000);
      return;
    }
  }),
    [navigate];

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="bg-white shadow-lg rounded-lg p-8 text-center border border-red-200">
          <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
          <p className="text-gray-700 mt-2">
            You need to log in to access this page.
          </p>
          <p className="text-sm text-gray-500 mt-1 animate-pulse">
            Redirecting to login...
          </p>
        </div>
      </div>
    );
  }

  useEffect(() => {
    apiClient
      .get("/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  const handleCheckboxChange = (userId) => {
    setSelectedUsers((prevSelected) => {
      if (prevSelected.includes(userId)) {
        return prevSelected.filter((id) => id !== userId);
      } else {
        return [...prevSelected, userId];
      }
    });
  };

  if (!users.length) {
    return <div>Loading users...</div>;
  }

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        <div className="text-md mb-3">
          <p>ទំព័រដើម / អ្នកប្រើប្រាស់</p>
        </div>

        <div className="shadow-sm">
          <CardToolBarUser />
        </div>

        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div>
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-200 font-suwannaphum text-md text-blue-900">
                <tr>
                  <th className="text-left pl-16 py-1 px-4 border-b flex">
                    <div className="mr-8">
                      <Checkbox />
                    </div>
                    <div className="mt-2.5">ឈ្មោះអ្នកប្រើប្រាស់</div>
                    <div className="text-xl mt-2 ml-2">
                      <ion-icon name="arrow-up-outline"></ion-icon>
                    </div>
                  </th>
                  
                  <th className="text-left pl-10 py-1 px-4 border-b">ភេទ</th>
                  <th className="text-left pl-16 py-1 px-4 border-b">Email</th>
                  <th className="text-left pl-6 py-1 px-4 border-b">
                    លេខទូរស័ព្ទ
                  </th>
                  <th className="text-left pl-10 py-1 px-4 border-b">
                    ដេប៉ាឌឺម៉ង់
                  </th>
                  <th className="text-left pl-10 py-1 px-4 border-b">តួនាទី</th>
                  <th className="text-left pl-6 py-1 px-4 border-b">
                    ស្ថានភាព
                  </th>
                  <th className="text-center pr-6 border-b">សកម្មភាព</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td className="text-left pl-16 py-4 px-4 text-gray-600 border-b flex">
                      <div className="mr-8">
                        <Checkbox
                          checked={selectedUsers.includes(user.id)}
                          onChange={() => handleCheckboxChange(user.id)}
                        />
                      </div>
                      <td className="text-left pl-6 py-2 px-4 text-gray-600 border-b">
                      {user.username}
                    </td>
                    </td>
                    
                    <td className="text-left pl-10 py-2 px-4 text-gray-600 border-b">
                      {user.gender}
                    </td>
                    <td className="text-left pl-16 py-2 px-4 text-gray-600 border-b">
                      {user.email}
                    </td>
                    
                    <td className="text-left pl-6 py-2 px-4 text-gray-600 border-b">
                      {user.phone}
                    </td>
                    <td className="text-left pl-12 py-2 px-4 text-gray-600 border-b">
                      {user.department}
                    </td>
                    <td className="text-left pl-10 py-1 px-4 text-gray-600 border-b">
                      {user.role}
                    </td>
                    <td className="text-left pl-8 py-2 px-4 text-gray-600 border-b">
                      {user.status}
                    </td>
                    <td className="text-center pr-6 text-lg border-b">
                      <div className="flex justify-center space-x-6">
                        <Link to={`/admin/users-edit/${user.id}`}>
                          <div className="cursor-pointer hover:text-blue-800">
                            <ion-icon name="create-outline" />
                          </div>
                        </Link>

                        <Link to={`/admin/users-delete/${user.id}`}>
                          <div className="cursor-pointer text-red-600 hover:text-red-800">
                            <ion-icon name="trash-outline" />
                          </div>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
