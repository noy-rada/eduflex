import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBook, FaImage, FaVideo } from "react-icons/fa";
import apiClient from "../../../services/apiClient";

export default function CreateCourse() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const [course, setCourse] = useState({
    title: "",
    subtitle: "",
    level: "",
    department: "",
    learn: "",
    description: "",
    date: "",
    user_id: "",
  });

  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);

  useEffect(() => {
    const token = sessionStorage.getItem("authToken");
    const storedUserId = sessionStorage.getItem("userId");

    if (!token) {
      setIsAuthenticated(false);
      setTimeout(() => navigate("/auth/login"), 2000);
      return;
    }

    if (storedUserId) {
      const parsedUserId = parseInt(storedUserId);
      setUserId(parsedUserId);
      setCourse((prev) => ({
        ...prev,
        user_id: parsedUserId,
      }));
    }
  }, [navigate]);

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
    formData.append("user_id", userId);

    if (image) {
      formData.append("image", image);
    }

    if (video) {
      formData.append("video", video);
    }

    try {
      const response = await apiClient.post("/courses", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (response.status === 200 || response.status === 201) {
        console.log("Course created successfully");

        // Reset state
        setCourse({
          title: "",
          subtitle: "",
          level: "",
          department: "",
          learn: "",
          description: "",
          date: "",
          user_id: userId,
        });
        setImage(null);
        setVideo(null);

        document.getElementById("imageInput").value = "";
        document.getElementById("videoInput").value = "";

        navigate("/admin/courses-table", {
          state: { message: "Course created successfully!" },
        });
      }
    } catch (error) {
      console.error("Error creating course:", error);
    }
  };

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
    <div className="grid grid-rows-[auto,auto,1fr] mx-8 text-sm p-8 bg-white rounded-lg shadow-sm">
      <div className="w-full flex justify-between items-center mb-4">
        <h3 className="text-lg text-center font-suwannaphum">បង្កើតវគ្គសិក្សា</h3>
        <div className="flex space-x-3">
          <Link to="/admin/courses">
            <button className="bg-gray-300 text-gray-700 px-3 py-2 rounded-md hover:bg-gray-400 font-suwannaphum text-md">
              ថយក្រោយ
            </button>
          </Link>
          <button
            type="submit"
            form="create-course-form"
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 font-suwannaphum text-md"
          >
            បង្កើតថ្មី
          </button>
        </div>
      </div>

      <form id="create-course-form" onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold mb-1 flex items-center">
              <FaBook className="mr-2 text-indigo-600" /> Course Title
            </label>
            <input
              required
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
              required
              name="subtitle"
              value={course.subtitle}
              onChange={handleChange}
              type="text"
              placeholder="Course Subtitle"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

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
              <option value="Others">Others</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold mb-1">Head Department</label>
            <select
              name="department"
              value={course.department}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Select Department</option>
              <option value="Computer Science">Computer Science</option>
              <option value="IT">IT</option>
              <option value="Data Science">Data Science</option>
              <option value="HR">HR</option>
              <option value="Others">Others</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="text-sm font-semibold mb-1">Course Description</label>
          <textarea
            name="description"
            value={course.description}
            onChange={handleChange}
            placeholder="Course Description"
            className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
          />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-sm font-semibold mb-1">What You Will Learn?</label>
            <select
              name="learn"
              value={course.learn}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            >
              <option value="">Select Learning Outcome</option>
              <option value="Programming Basics">Programming Basics</option>
              <option value="Problem Solving Skills">Problem Solving Skills</option>
              <option value="Data Structures and Algorithms">Data Structures and Algorithms</option>
              <option value="Others">Others</option>
            </select>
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

        <div className="mb-6">
          <label className="text-sm font-semibold mb-1 flex items-center">
            <FaImage className="mr-2 text-indigo-600" /> Cover Photo
          </label>
          <input
            id="imageInput"
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div className="mb-6">
          <label className="text-sm font-semibold mb-1 flex items-center">
            <FaVideo className="mr-2 text-indigo-600" /> Promotional Video
          </label>
          <input
            id="videoInput"
            type="file"
            accept="video/*"
            onChange={(e) => setVideo(e.target.files[0])}
            className="w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>
      </form>
    </div>
  );
}
