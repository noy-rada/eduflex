import React, { useEffect, useState } from "react";
import apiClient from "../../services/apiClient";
import Checkbox from "@mui/material/Checkbox";
import { Link } from "react-router-dom";
// import axios from "axios";
// import data from "../../models/db.json";

// component
import ToolBarUserManagement from "../../components/ToolBar/Settings/ToolBarUserManagement";

// const users = data.Users;

export default function UserManagement() {
  const [usersData, setUsersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUsers, setSelectedUsers] = useState([]);
  useEffect(() => {
    const fetchUsersData = async () => {
      try {
        const response = await apiClient.get("/users");
        setUsersData(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch Users data. ");
        setLoading(false);
      }
    };

    // const [data, setData] = useState([]);
    // useEffect(() => {
    //   axios
    //     .get("http://localhost:3000/Users")
    //     .then((res) => setData(res.data))
    //     .catch((err) => console.log(err));
    fetchUsersData();
  }, []);

  const handleCheckboxChange = (event, userId) => {
    if (event.target.checked) {
      setSelectedUsers((prev) => [...prev, userId]);
    } else {
      setSelectedUsers((prev) => prev.filter((id) => id !== userId));
    }
  };

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>ការកំណត់ / អ្នកប្រើប្រាស់</p>
        </div>

        {/* Tool Bar */}
        <div className="">
          <ToolBarUserManagement />
        </div>

        {/* User Management Table */}
        <div className="bg-white shadow-sm rounded-md mt-2">
          {loading ? (
            <p>Loading...</p>
          ) : error ? (
            <p>{error}</p>
          ) : (
            // this line.
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-200 font-suwannaphum text-md rounded-md font-bold text-blue-900 shadow-sm">
                <tr>
                  <th className="text-left pl-16 py-1 px-4  border-b flex">
                    <div className="mr-8">
                      <Checkbox />
                    </div>
                    <div className="mt-2.5">ឈ្មោះអ្នកប្រើប្រាស់</div>
                    <div className="text-xl mt-2 ml-2">
                      <ion-icon name="arrow-up-outline"></ion-icon>
                    </div>
                  </th>
                  <th className="text-center pr-6 border-b">ភេទ</th>
                  <th className="text-left pl-10 py-1 px-4 border-b">
                    ថ្ងៃខែឆ្នាំកំណើត
                  </th>
                  <th className="text-center pr-6  border-b">
                    មុខងាអ្នកប្រើប្រាស់
                  </th>
                  <th className="text-center pr-6  border-b">ស្ថានភាព</th>
                  <th className="text-center pl-3 pr-9 px-4  border-b">
                    Email
                  </th>
                  {/* <th className="text-left pl-10 py-1 px-4 border-b">
                    Password
                  </th> */}
                  <th className="text-center pr-6  border-b">សកម្មភាព</th>
                </tr>
              </thead>

              {/*  */}

              <tbody>
                {usersData.map((user) => (
                  <tr key={user.id}>
                    <td className="text-left pl-16 py-4 px-4 text-gray-600 border-b flex">
                      <div className="mr-8">
                        <Checkbox
                          checked={selectedUsers.includes(user.id)}
                          onChange={(e) => handleCheckboxChange(e, user.id)}
                        />
                      </div>
                      <div className="mt-2.5">{user.username}</div>
                    </td>
                    <td className="text-left pl-2 py-2 px-4 text-gray-600 border-b">
                      {user.gender}
                    </td>
                    <td className="text-left pl-10 py-1 px-4 text-gray-600 border-b">
                      {user.dob}
                    </td>
                    <td className="text-left pl-2 py-1 px-4 text-gray-600 border-b">
                      {user.usertype}
                    </td>
                    <td className="text-left pl-2 py-1 px-4 text-gray-600 border-b">
                      {user.status}
                    </td>
                    <td className="text-left pl-10 py-1 px-4 text-gray-600 border-b">
                      {user.email}
                    </td>
                    {/* <td className="text-left pl-10 py-1 px-4 text-gray-600 border-b">
                      {user.password}
                    </td> */}

                    <td className="text-center pr-6 text-lg border-b">
                      <div className="flex justify-center space-x-6">
                        <Link to="/admin/users-user">
                          <div className="cursor-pointer text-blue-600">
                            <ion-icon name="create-outline" />
                          </div>
                        </Link>

                        <Link to="/admin/users-user">
                          <div className="cursor-pointer text-gray-600">
                            <ion-icon name="settings-outline" />
                          </div>
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {/* this line  */}
        </div>
      </div>
    </>
  );
}
