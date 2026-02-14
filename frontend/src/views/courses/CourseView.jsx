import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import apiClient from "../../services/apiClient";

export default function CourseView() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiClient.get(`/courses/${id}`);
        if (response.status === 200) {
          setCourse(response.data);
          setLessons(response.data.lessons || []); // Assuming lessons are part of the response
        } else {
          console.error("Failed to fetch course data");
        }
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return <div className="text-center text-gray-600 py-20">Loading course...</div>;
  }

  if (!course) {
    return <div className="text-center text-red-500 py-20">Course not found.</div>;
  }

  return (
    <div className="mx-4 md:mx-12 my-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left: Video & Overview */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
          {course.video ? (
            <video
              controls
              src={course.video}
              className="w-full h-64 object-cover"
            />
          ) : (
            <div className="w-full h-64 bg-gray-100 flex items-center justify-center text-gray-500">
              No video available
            </div>
          )}
          <div className="p-4">
            <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="text-sm text-gray-500 space-y-1">
              <div><strong>Level:</strong> {course.level || "N/A"}</div>
              <div><strong>Department:</strong> {course.department || "N/A"}</div>
              <div><strong>Date:</strong> {course.date || "N/A"}</div>
            </div>
          </div>
        </div>

        {/* Right: Lessons */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4">
          <h3 className="text-xl font-semibold mb-4">
            {lessons.length} Lesson{lessons.length !== 1 && "s"}
          </h3>
          {lessons.length === 0 ? (
            <p className="text-gray-500">No lessons added yet.</p>
          ) : (
            lessons.map((section, idx) => (
              <div key={idx} className="mb-6">
                <h4 className="font-semibold text-gray-700 text-lg mb-2">
                  {section.section}
                </h4>
                {section.items.map((lesson, index) => (
                  <div key={index} className="flex items-center mb-3">
                    <div className="w-12 h-12 bg-gray-300 rounded-lg flex-shrink-0" />
                    <div className="ml-3">
                      <p className="text-gray-800">{lesson.title}</p>
                      <span className="text-gray-500 text-sm">{lesson.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
