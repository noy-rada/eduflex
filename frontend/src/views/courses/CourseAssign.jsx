import React, { useState, useEffect } from "react";
import CardToolBar from "../../components/Cards/Courses/CardToolBar";
import PaginationCourse from "../../components/Paginations/PaginationCourse";
import apiClient from "../../services/apiClient"; // Import apiClient

const Card = ({ image, title, duration, createdAt, progress }) => {
  return (
    <div className="bg-white shadow-md rounded-lg">
      <img
        src={image}
        alt="Course Thumbnail"
        className="rounded-t-lg w-full h-60 object-cover"
      />
      <div className="p-4 mr-3 ml-3">
        <div className="flex justify-between text-gray-400 text-md mb-4">
          <span>{duration}</span>
          <span>Created: {createdAt}</span>
        </div>
        <h3 className="text-blue-600 font-semibold text-md mt-3">{title}</h3>
        <div className="flex items-center space-x-2 mt-4">
          <div className="w-full bg-gray-200 h-3 rounded-md">
            <div
              className="bg-green-500 h-3 rounded-md"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-md font-semibold text-gray-400">{progress}%</span>
        </div>
      </div>
    </div>
  );
};

export default function CourseAssign() {
  const [courses, setCourses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [coursesPerPage] = useState(4); // Set the number of courses per page
  const [loading, setLoading] = useState(true); // To handle loading state

  useEffect(() => {
    // Fetch courses from the API using apiClient
    const fetchCourses = async () => {
      try {
        const response = await apiClient.get("/courses"); // API call to fetch courses
        if (response.status === 200) {
          setCourses(response.data);
        } else {
          console.error("Failed to fetch courses");
        }
      } catch (error) {
        console.error("Error fetching courses:", error);
      } finally {
        setLoading(false); // Set loading to false once data is fetched
      }
    };

    fetchCourses();
  }, []); // Empty dependency array to run the effect only once

  // Get current courses for the current page
  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = courses.slice(indexOfFirstCourse, indexOfLastCourse);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Total pages based on the number of courses and courses per page
  const totalPages = Math.ceil(courses.length / coursesPerPage);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full border-t-4 border-blue-500 w-16 h-16"></div>
      </div>
    ); // Show loading spinner while data is being fetched
  }

  return (
    <>
      <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
        {/* Breadcrumb */}
        <div className="text-md mb-3">
          <p>ទំព័រដើម / ផ្តល់វគ្គសិក្សា</p>
        </div>

        {/* Tool Bar */}
        <div className="">
          <CardToolBar />
        </div>

        {/* Content Cards */}
        <div className="bg-white shadow-md rounded-md mt-2 font-sans">
          <div className="grid grid-cols-3 gap-6 p-5">
            {currentCourses.length > 0 ? (
              currentCourses.map((course) => (
                <div key={course.id} className="rounded-md">
                  <Card
                    image={course.image} // Assuming the course has an 'icon' field for the image URL
                    title={course.title}
                    duration={course.duration || "N/A"} // Use default if no duration
                    createdAt={course.created_at} // Date format can be customized
                    progress={course.progress || 0} // Assuming there's a 'progress' field
                  />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500">No courses available</p>
            )}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center mt-1 w-full">
          <div className="flex items-center gap-2 p-2 bg-white shadow-sm rounded-md border border-gray-200">
            {/* Previous Button */}
            <button
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-300"
            >
              Previous
            </button>

            {/* Page Number */}
            <span className="text-sm text-gray-700">
              Page {currentPage} of {totalPages}
            </span>

            {/* Next Button */}
            <button
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-blue-500 text-white rounded-md disabled:bg-gray-300"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
