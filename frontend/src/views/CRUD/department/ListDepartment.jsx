import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Checkbox from "@mui/material/Checkbox";
import CardToolBarDepartment from "../../../components/ToolBar/CardToolBarDepartment";
import apiClient from "../../../services/apiClient";

export default function ListDepartments() {
  const [departmentsData, setDepartmentsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    const fetchDepartmentsData = async () => {
      try {
        const response = await apiClient.get("/departments");
        setDepartmentsData(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch Departments data.");
        setLoading(false);
      }
    };
    fetchDepartmentsData();
  }, []);

  // Handle "select all" checkbox change
  const handleSelectAll = (event) => {
    setSelectAll(event.target.checked);
  };

  // Handle individual checkbox change
  const handleCheckboxChange = (event, index) => {
    const newDepartmentsData = [...departmentsData];
    newDepartmentsData[index].selected = event.target.checked;
    setDepartmentsData(newDepartmentsData);
  };

  useEffect(() => {
    const newDepartmentsData = departmentsData.map((department) => ({
      ...department,
      selected: selectAll,
    }));
    setDepartmentsData(newDepartmentsData);
  }, [selectAll]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>ទំព័រដើម / ដេប៉ាឌឺម៉ង់</p>
        </div>

        {/* Tool Bar */}
        <div className="shadow-sm">
          <CardToolBarDepartment />
        </div>

        {/* Content Area with Cards */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans">
          <div>
            <table className="min-w-full border-collapse">
              <thead className="bg-gray-200 font-suwannaphum text-md rounded-md font-bold text-blue-900 shadow-sm">
                <tr>
                  <th className="text-left pl-16 py-1 px-4 border-b flex">
                    <div className="mr-8">
                      <Checkbox checked={selectAll} onChange={handleSelectAll} />
                    </div>
                    <div className="mt-2.5">ឈ្មោះដេប៉ាដឺម៉ង់</div>
                    <div className="text-xl mt-2 ml-2">
                      <ion-icon name="arrow-up-outline"></ion-icon>
                    </div>
                  </th>
                  <th className="text-left pl-16 py-1 px-4 border-b">
                    ការពិពណ៌នា
                  </th>
                  <th className="text-left pl-10 py-1 px-4 border-b">
                    អ្នកប្រើប្រាស់សរុប
                  </th>
                  <th className="text-left pl-3.5  border-b ">សកម្មភាព</th>
                </tr>
              </thead>
              <tbody>
                {departmentsData.map((department, index) => (
                  <tr key={department.id}>
                    <td className="text-left pl-16 py-1 px-4 text-gray-600 border-b flex">
                      <div className="mr-8 ">
                        <Checkbox
                          checked={department.selected || false}
                          onChange={(e) => handleCheckboxChange(e, index)}
                        />
                      </div>
                      <div className="mt-2.5">{department.name}</div>
                    </td>
                    <td className="text-left pl-1 px-4 text-gray-600 border-b">
                      {department.description}
                    </td>
                    <td className="text-left pl-16 py-1 px-4 text-gray-600 border-b">
                      {department.TotalUser}
                    </td>
                    {/* button Edit*/}
                    <td className="  border-b ">
                      <button className="text-blue-600 hover:text-blue-800 mr-2 ">
                        <Link
                          to={`/admin/users-department-edit/${department.id}`}
                        >
                          <div className="cursor-pointer text-xl">
                            <ion-icon name="create-outline" />
                          </div>
                        </Link>
                      </button>
                      {/* Button delete */}
                      <button className="text-red-600 hover:text-red-800">
                        <Link
                          to={`/admin/users-department-delete/${department.id}`}
                        >
                          <div className="cursor-pointer text-xl ">
                            <ion-icon name="trash-outline"></ion-icon>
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
    </>
  );
}
