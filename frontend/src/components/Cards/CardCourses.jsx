import React, { useEffect, useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineSignalCellularAlt } from "react-icons/md";
import { Link } from "react-router-dom";
import apiClient from "../../services/apiClient"; // Import apiClient

function Image({ image, title, date, level, description, subtitle }) {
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


export default function CardCourses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true); // For loading state

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Make an API request to the 'getLastCourses' route
                const response = await apiClient.get("/last-courses", {
                    params: { limit: 3 }, // Pass the limit as a query parameter
                });
                setCourses(response.data); // Set the courses data
            } catch (error) {
                console.error("Error fetching courses:", error);
            } finally {
                setLoading(false); // Set loading to false after data is fetched
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full border-t-4 border-blue-500 w-16 h-16"></div>
            </div>
        ); // Show loading spinner
    }

    return (
        <section className="py-3">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-md font-semibold text-gray-700">Latest Courses</h2>
                    <Link to="/admin/courses">
                        <div className="flex items-center text-blue-900 cursor-pointer">
                            <p className="text-md">All Courses</p>
                            <FaArrowRightLong className="ml-2 text-md" />
                        </div>
                    </Link>
                </div>

                {/* Image content */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <Link to={`/admin/courses-view/${course.id}`} key={course.id}>
                            <div className="rounded-sm transition duration-300">
                                <Image
                                    image={course.icon}
                                    title={course.title}
                                    date={course.created_at}
                                    level={course.level}
                                    // updated_at={course.subtitle} 
                                    description={course.description} 
                                />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
