import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FaSave, FaBook, FaImage, FaVideo
} from "react-icons/fa";
import apiClient from "../../../services/apiClient";

export default function UpdateCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState("");

  const [course, setCourse] = useState({
    title: "", subtitle: "", level: "", department: "",
    learn: "", description: "", date: "", image: "", video: ""
  });

  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await apiClient.get(`/courses/${id}`);
        if (response.status === 200) {
          setCourse(response.data);
        } else {
          setError("Failed to fetch course data");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load course data.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCourse((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", course.title);
    formData.append("subtitle", course.subtitle);
    formData.append("level", course.level);
    formData.append("department", course.department);
    formData.append("learn", course.learn);
    formData.append("description", course.description);
    formData.append("date", course.date);

    if (image) {
      formData.append("image", image);
    }

    if (video) {
      formData.append("video", video);
    }

    try {
      const response = await apiClient.post(`/courses/${id}?_method=PUT`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200) {
        setSuccessMessage("🎉 Course updated successfully!");
        setTimeout(() => {
          navigate("/admin/courses-table", {
            state: { message: "Course updated successfully!" }
          });
        }, 2000);
      } else {
        throw new Error("Update failed");
      }
    } catch (err) {
      console.error("Update error:", err);
      setError("Failed to update course. Please try again.");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="grid grid-rows-[auto,auto,1fr] mx-8 text-sm p-8 bg-white rounded-lg shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-suwannaphum">កែប្រែវគ្គសិក្សា</h3>
        {successMessage && (
          <div className="bg-green-100 text-green-800 px-4 py-2 mb-4 rounded-md border border-green-300 shadow-sm transition-all duration-300 ease-in-out">
            {successMessage}
          </div>
        )}
        <div className="flex space-x-3">
          <Link to="/admin/courses-table">
            <button className="bg-gray-300 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-400 font-suwannaphum">
              ថយក្រោយ
            </button>
          </Link>
          <button
            type="submit"
            form="update-course-form"
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 font-suwannaphum"
          >
            កែប្រែ
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-200 text-red-800 p-2 rounded mb-4">{error}</div>
      )}

      <form id="update-course-form" onSubmit={handleSubmit}>
        {/* Title & Subtitle */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold mb-1 flex items-center">
              <FaBook className="mr-2 text-indigo-600" /> Course Title
            </label>
            <input
              name="title"
              value={course.title}
              onChange={handleChange}
              type="text"
              placeholder="Course Title"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1">Course Subtitle</label>
            <input
              name="subtitle"
              value={course.subtitle}
              onChange={handleChange}
              type="text"
              placeholder="Course Subtitle"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Level & Department */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold mb-1">Level</label>
            <select
              name="level"
              value={course.level}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Select Level</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold mb-1">Head Department</label>
            <input
              name="department"
              value={course.department}
              onChange={handleChange}
              type="text"
              placeholder="Head Department"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="text-sm font-semibold mb-1">Course Description</label>
          <textarea
            name="description"
            value={course.description}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
          />
        </div>

        {/* Learn & Date */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold mb-1">What Students Will Learn?</label>
            <input
              name="learn"
              value={course.learn}
              onChange={handleChange}
              placeholder="Type here..."
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm font-semibold mb-1">Create Date</label>
            <input
              name="date"
              value={course.date}
              onChange={handleChange}
              type="date"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Image Preview */}
        {course.image && typeof course.image === "string" && (
          <div className="mb-4">
            <label className="text-sm font-semibold mb-1">Current Image</label>
            <img src={course.image} alt="Course" className="w-32 rounded shadow" />
          </div>
        )}

        {/* Upload Image */}
        <div className="mb-6">
          <label className="flex text-sm font-semibold mb-1 items-center">
            <FaImage className="mr-2 text-indigo-600" /> Cover Photo (optional)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0] || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Video Preview */}
        {course.video && typeof course.video === "string" && (
          <div className="mb-4">
            <label className="text-sm font-semibold mb-1">Current Video</label>
            <video src={course.video} controls className="w-64 rounded shadow" />
          </div>
        )}

        {/* Upload Video */}
        <div className="mb-6">
          <label className="flex text-sm font-semibold mb-1 items-center">
            <FaVideo className="mr-2 text-indigo-600" /> Promotional Video (optional)
          </label>
          <input
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0] || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </form>
    </div>
  );
}
