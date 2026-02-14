import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// components
import CardStats from "../../../components/Cards/CardStats";
import CardEventCourse from "../../../components/Cards/Courses/CardEvents";

export default function Report() {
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
  }),[navigate];

  if (!isAuthenticated) {
    return (
      <div className="flex justify-center items-center bg-gray-50">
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

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8">
        {/* Card Stats */}
        <div className="">
          <div class="grid grid-cols-4  gap-4">
            <CardStats
              title="Course Completed"
              icon={<ion-icon name="document-outline"></ion-icon>}
              num="98"
            />
            <CardStats
              title="In process"
              icon={<ion-icon name="trending-up-sharp"></ion-icon>}
              num="98"
            />
            <CardStats
              title="Upcoming Course"
              icon={<ion-icon name="document-text-outline"></ion-icon>}
              num="98"
            />
            <CardStats
              title="Watch Time"
              icon={<ion-icon name="time-outline"></ion-icon>}
              num="56:25"
            />
          </div>
        </div>

        <div className="text-sm font-suwannaphum mt-4">
          <p>របាយការណ៍ / វគ្គសិក្សា</p>
        </div>

        {/* Card LineChart */}
        <div className="bg-white shadow-sm rounded-md mt-2 font-sans h-3/5">
          <CardEventCourse />
        </div>
      </div>
    </>
  );
}
