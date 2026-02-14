import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import apiClient from "../../../services/apiClient"; // Import apiClient

export default function CardEvents() {
  const [courses, setCourses] = useState([]); // State to store fetched courses
  const [loading, setLoading] = useState(true); // Loading state to show loading spinner
  const [currentPage, setCurrentPage] = useState(1); // Current page state
  const [coursesPerPage] = useState(10); // Set the number of courses per page to 10

  // Fetch courses from API when component mounts
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await apiClient.get("/courses"); // Assuming `/courses` is the correct endpoint
        if (response.status === 200) {
          setCourses(response.data); // Set fetched courses to state
        } else {
          console.error("Failed to fetch courses");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false); // Set loading to false after data is fetched
      }
    };

    fetchCourses(); // Call the fetchCourses function
  }, []); // Empty dependency array to run the effect only once when component mounts

  // Get current courses for the current page
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = courses.slice(indexOfFirstCourse, indexOfLastCourse);

  // Total pages based on the number of courses and courses per page
  const totalPages = Math.ceil(courses.length / coursesPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full border-t-4 border-blue-500 w-16 h-16"></div>
      </div>
    ); // Show loading spinner while data is being fetched
  }

  return (
    <>
      <div className="container mx-auto p-0 ">
        <div className="overflow-x-auto bg-gray-100 shadow-md rounded-lg ">
          <table className="min-w-full border-collapse ">
            <thead className="bg-gray-200">
              <tr>
                <th className="text-left pl-16 py-3 px-4 font-bold text-base text-gray-600 border-b">
                  Name Event
                </th>
                <th className="text-left pl-16 py-3 px-4 font-bold text-base text-gray-600 border-b">
                  Description
                </th>
                <th className="text-left pl-0 py-3 px-4 font-bold text-base text-gray-600 border-b">
                  Starting
                </th>
                <th className="text-left pl-0 py-3 px-4 font-bold text-base text-gray-600 border-b">
                  Date Created
                </th>
                <th className="text-left pl-0 py-3 px-4 font-bold text-base text-gray-600 border-b">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-700">
              {currentCourses.length === 1 ? (
                // If there's only one course, render just one row
                <tr key={currentCourses[0].id} className="bg-white border-b">
                  <td className="py-3 px-4 pl-16">{currentCourses[0].title}</td>
                  <td className="py-3 px-4 pl-16">{currentCourses[0].description}</td>
                  <td className="py-3 px-4 pl-0">{currentCourses[0].updated_at}</td>
                  <td className="py-3 px-4 pl-0">{currentCourses[0].created_at}</td>
                  <td className="py-3 px-4 pl-0">
                    <Link to={`/edit-event/${currentCourses[0].id}`}>
                      <button className="text-blue-600 hover:text-blue-800 mr-2">
                        <ion-icon name="create-outline" class="size-5" />
                      </button>
                    </Link>
                    <button className="text-red-600 hover:text-red-800">
                      <ion-icon name="trash-outline" class="size-5" />
                    </button>
                  </td>
                </tr>
              ) : (
                // If more than one course, display normally with pagination
                currentCourses.map((event) => (
                  <tr key={event.id} className="bg-white border-b">
                    <td className="py-3 px-4 pl-16">{event.title}</td>
                    <td className="py-3 px-4 pl-16">{event.description}</td>
                    <td className="py-3 px-4 pl-0">{event.updated_at}</td>
                    <td className="py-3 px-4 pl-0">{event.created_at}</td>
                    <td className="py-3 px-4 pl-0">
                      <Link to={`/edit-event/${event.id}`}>
                        <button className="text-blue-600 hover:text-blue-800 mr-2">
                          <ion-icon name="create-outline" class="size-5" />
                        </button>
                      </Link>
                      <button className="text-red-600 hover:text-red-800">
                        <ion-icon name="trash-outline" class="size-5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {currentCourses.length > 1 && (
          <div className="flex justify-center items-center mt-4">
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-300"
            >
              Previous
            </button>

            <span className="px-4 py-2 text-md text-gray-700">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
}
