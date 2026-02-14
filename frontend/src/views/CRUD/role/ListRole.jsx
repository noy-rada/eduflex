import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Checkbox from "@mui/material/Checkbox";
import CardToolBarRole from "../../../components/ToolBar/CardToolBarRole";
import apiClient from "../../../services/apiClient"; // Import your API client

export default function ListRole() {
  const [rolesData, setRolesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectAll, setSelectAll] = useState(false); // State for "select all" checkbox

  // Fetch roles data from the API
  useEffect(() => {
    const fetchRolesData = async () => {
      try {
        const response = await apiClient.get("/roles");
        setRolesData(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch roles data.");
        setLoading(false);
      }
    };

    fetchRolesData();
  }, []);

  // Handle "select all" checkbox change
  const handleSelectAll = (event) => {
    setSelectAll(event.target.checked);
  };

  // Handle individual checkbox change
  const handleCheckboxChange = (event, index) => {
    const newRolesData = [...rolesData];
    newRolesData[index].selected = event.target.checked;
    setRolesData(newRolesData);
  };

  useEffect(() => {
    const newRolesData = rolesData.map((role) => ({
      ...role,
      selected: selectAll,
    }));
    setRolesData(newRolesData);
  }, [selectAll]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
      {/* Breadcrumb */}
      <div className="text-md mb-3">
        <p>ទំព័រដើម / តួនាទី</p>
      </div>

      {/* Tool Bar */}
      <div className="shadow-sm">
        <CardToolBarRole />
      </div>

      {/* Content Area with Cards */}
      <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
        <div>
          <table className="min-w-full border-collapse">
            <thead className="bg-gray-200 font-suwannaphum text-md rounded-md font-bold text-blue-900 shadow-sm">
              <tr>
                <th className="text-left pl-16 py-1 px-4  border-b flex"> 
                  <div className="mr-8">
                    <Checkbox checked={selectAll} onChange={handleSelectAll} />
                  </div>
                  <div className="mt-2.5">ឈ្មោះតួនាទី</div>
                  <div className="text-xl mt-2 ml-2">
                    <ion-icon name="arrow-up-outline"></ion-icon>
                  </div>
                </th>
                <th className="text-left pl-4 py-1 px-4  border-b">ពិពណ៌នា</th>
                <th className="text-left pl-10 py-1 px-4 border-b">អ្នកប្រើប្រាស់សរុប</th>
                <th className="text-left border-b ">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody>
              {rolesData.map((role, index) => (
                <tr key={role.id}>
                  <td className="text-left pl-16 py-1 text-gray-600 border-b flex">
                    <div className="mr-8">
                      <Checkbox
                        checked={role.selected || false} // Bind each checkbox to `role.selected`
                        onChange={(e) => handleCheckboxChange(e, index)}
                      />
                    </div>
                    <div className="mt-2.5">{role.name}</div>
                  </td>
                  <td className="text-left py-1 px-4 text-gray-600 border-b">
                    {role.description}
                  </td>
                  <td className="text-left pl-16 py-1 px-4 text-gray-600 border-b">
                    {role.TotalUser}
                  </td>
                  <td className="text-left space-x-6 border-b">
                    <button className="text-blue-600 hover:text-blue-800">
                      <Link to={`/admin/users-role-edit/${role.id}`}>
                        <div className="cursor-pointer text-xl">
                          <ion-icon name="create-outline" />
                        </div>
                      </Link>
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Link to={`/admin/users-role-delete/${role.id}`}>
                        <div className="cursor-pointer text-xl">
                          <ion-icon name="trash-outline" />
                        </div>
                      </Link>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
