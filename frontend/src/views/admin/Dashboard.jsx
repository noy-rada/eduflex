import React, { useEffect, useState } from "react";
import {useNavigate} from "react-router-dom"

// components
import CardStats from "../../components/Cards/CardStats";
import CardCourses from "../../components/Cards/CardCourses";
import CardLineChart from "../../components/Cards/CardLineChart";
import CardLastActivity from "../../components/Cards/CardLastActivity";


export default function Dashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = sessionStorage.getItem("authToken");

    //If no token, redirect to login
    if (!token) {
      setIsAuthenticated(false);
      setTimeout(() => navigate("/auth/login"), 2000);
      return
    }
  }), [navigate]


  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="bg-white shadow-lg rounded-lg p-8 text-center border border-red-200">
          <h2 className="text-2xl font-bold text-red-600">Access Denied</h2>
          <p className="text-gray-700 mt-2">You need to log in to access this page.</p>
          <p className="text-sm text-gray-500 mt-1 animate-pulse">Redirecting to login...</p>
        </div>
      </div>
    );
  }


  return (
    <>
      <div className="grid grid-cols-4 gap-5 mx-8 pt-0">
        {/* Card Stats */}
        <div className="col-span-3   ">
          <div class="grid grid-cols-4  gap-4">
            <CardStats title="Course Completed" icon={<ion-icon name='document-outline'></ion-icon>} num="98" />
            <CardStats title="In process" icon={<ion-icon name="trending-up-sharp"></ion-icon>} num="98" />
            <CardStats title="Upcoming Course" icon={<ion-icon name="document-text-outline"></ion-icon>} num="98" />
            <CardStats title="Watch Time" icon={<ion-icon name='time-outline'></ion-icon>} num="56:25" />
          </div>
        </div>

        {/* Card Last Activity */}
        <div className="row-span-2 bg-white shadow-sm rounded-sm">
          <CardLastActivity />
        </div>

        {/* Card LineChart */}
        <div className="col-span-3 bg-white shadow-sm rounded-sm h-100">
          <CardLineChart />
        </div>

        {/* Card Courses */}
        <div className="col-span-4 bg-white shadow-md rounded-sm max-h-max">
          {/* <Link to="/admin/courses-view"> */}
            <CardCourses />
          {/* </Link> */}
        </div>
      </div>
    </>
  );
}
