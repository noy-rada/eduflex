import React, { useEffect, useState } from "react";
import { MdOutlineSignalCellularAlt } from "react-icons/md";
import { Link } from "react-router-dom";
import apiClient from "../../../services/apiClient"; // Import apiClient
import CardToolBar from "../../../components/Cards/Courses/CardToolBar";

// Image Component to Display Course Details
function Image({ image, title, date, level, description }) {
    return (
        <div className="border rounded-xl cursor-pointer marker:shadow-md hover:shadow-xl hover:scale-105 transition duration-300 ease-in-out m-4 p-4 bg-white">
            <img className="rounded-xl h-60 w-full object-cover" src={image} alt={title} />
            <div className="ml-4 mt-4">
                <div className="flex items-center space-x-4">
                    <MdOutlineSignalCellularAlt className="text-green-600 text-xl" />
                    <div className="flex justify-between w-full">
                        <p className="text-gray-600 text-sm">{level}</p>
                        <p className="text-gray-600 text-sm">Created: {date}</p>
                    </div>
                </div>
                <div className="mt-5">
                    <h2 className="text-blue-900 text-xl font-semibold truncate">{title}</h2>
                </div>
                <div className="mt-3">
                    <p className="text-gray-500 text-sm">{description}</p>
                </div>
                <div className="mt-3">
                    <p className="text-gray-500 text-sm"></p>
                </div>
            </div>
        </div>
    );
}

// Pagination Component
function PaginationCourse({ currentPage, totalPages, paginate }) {
    return (
        <div className="flex items-center gap-4 p-4">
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
    );
}

// ListCourses Component
function ListCourses(prop) {
    return (
        <div className="bg-white shadow-md rounded-xl cursor-pointer marker:shadow-md hover:shadow-xl hover:scale-105 transition duration-300 ease-in-out">
            <div className="flex flex-col">
                {prop.image && (
                    <img
                        className="rounded-xl w-full h-60"
                        src={prop.image}
                        alt="course-thumbnail"
                    />
                )}
                <div className="flex mt-2 ml-8">
                    <MdOutlineSignalCellularAlt className="fill-green-700 size-7" />
                    <div className="flex justify-between w-full text-gray-500 text-md mr-8 ml-2">
                        <span>{prop.level}</span>
                    </div>
                </div>
                <div>
                    <h3 className="text-blue-900 text-md font-semibold mt-2 ml-8 w-65 truncate overflow-hidden whitespace-nowrap">
                        <b>{prop.title}</b>
                    </h3>
                    <p className="text-gray-500 text-md mt-3 ml-8 mb-2">{prop.date}</p>
                </div>
            </div>
        </div>
    );
}

// Main Courses Component
export default function Courses() {
    const [courses, setCourses] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [coursesPerPage] = useState(6); // Set the number of courses per page
    const [loading, setLoading] = useState(true); // For loading state

    // Fetch data on component mount using apiClient
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await apiClient.get("/courses");
                if (response.status === 200) {
                    setCourses(response.data);
                } else {
                    console.error("Failed to fetch courses");
                }
            } catch (error) {
                console.error("Error fetching courses:", error);
            } finally {
                setLoading(false); // Set loading to false after data is fetched
            }
        };

        fetchData();
    }, []);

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
        ); // Show loading spinner
    }

    return (
        <>
            <div className="grid grid-rows-[auto,auto,1fr] mx-8">
                {/* Breadcrumb */}
                <div className="text-md mb-3 font-suwannaphum text-sm">
                    <p>ទំព័រដើម / វគ្គសិក្សា</p>
                </div>

                {/* Tool Bar */}
                <div className="">
                    <CardToolBar />
                </div>

                {/* Content Area with Cards */}
                <div className="bg-white shadow-md rounded-md mt-2">
                    <div className="grid grid-cols-3 gap-6 p-5">
                        {currentCourses.length > 0 ? (
                            currentCourses.map((course) => (
                                <div key={course.id} className="rounded-md">
                                    <Link to={`/admin/courses-view/${course.id}`}>
                                        <Image
                                            image={course.image || "/path/to/default-image.jpg"} // Handle fallback image
                                            title={course.title}
                                            date={course.created_at} // Format date
                                            level={course.level}
                                            description={course.description}
                                        />
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <p className="text-center text-gray-500">No courses available</p>
                        )}
                    </div>
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center mt-2 w-full">
                    <PaginationCourse
                        currentPage={currentPage}
                        totalPages={totalPages}
                        paginate={paginate}
                    />
                </div>
            </div>
        </>
    );
}
