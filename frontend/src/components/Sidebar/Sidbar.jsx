import React from "react";
import logo from "../../assets/images/EduFlex-logo.png";
import { Link, NavLink, useLocation } from "react-router-dom";

export default function Sidebar() {
    const [collapseShow, setCollapseShow] = React.useState("hidden");
    
    // Get current route to handle active subroutes
    const location = useLocation();

    // Check if current path 
    const isUsersActive = location.pathname.startsWith("/admin/users");
    const isCoursesActive = location.pathname.startsWith("/admin/courses");
    const isSettingsActive = location.pathname.startsWith("/admin/setting");

    return (
        <>
            <nav className="font-suwannaphum text-sm md:left-0 z-50 md:block md:fixed md:top-0 md:bottom-0 md:overflow-y-auto md:flex-row md:flex-nowrap md:overflow-hidden shadow-xl bg-white flex flex-wrap items-center justify-between relative md:w-64 z-10 px-6">
                <div className="md:flex-col md:items-stretch md:min-h-full md:flex-nowrap px-0 flex flex-wrap items-center justify-between w-full mx-auto">
                    
                    {/* Toggler */}
                    <button
                        className="cursor-pointer text-black opacity-50 md:hidden px-3 py-1 text-xl leading-none bg-transparent rounded border border-solid border-transparent"
                        type="button"
                        onClick={() =>
                            setCollapseShow(
                                collapseShow === "hidden"
                                    ? "bg-white m-2 py-3 px-6"
                                    : "hidden"
                            )
                        }
                    >
                        <i className="fas fa-bars"></i>
                    </button>

                    {/* Brand */}
                    <div className="flex items-center">
                        <Link className="inline-flex items-center" to="/">
                            <img src={logo} className="w-[55px]" alt="logo" />
                            <span className="text-lg text-blue-950 font-bold mt-2 ml-2">
                                EduFlex
                            </span>
                        </Link>
                    </div>

                    {/* Menu */}
                    <div
                        className={
                            "md:flex md:flex-col md:items-stretch md:opacity-100 md:relative md:mt-4 md:shadow-none shadow absolute top-0 left-0 right-0 z-40 overflow-y-auto overflow-x-hidden h-auto items-center flex-1 rounded " +
                            collapseShow
                        }
                    >
                        <div className="mt-2">
                            <ul>
                                {/* Dashboard */}
                                <li className="mb-1">
                                    <NavLink
                                        to="/admin/dashboard"
                                        className={({ isActive }) =>
                                            isActive
                                                ? " text-white bg-blue-600 px-2 p-2 rounded-md block"
                                                : "px-2 p-2 text-gray-700 hover:bg-blue-100 hover:text-gray-700 rounded-md transition-colors duration-200 ease-in-out block"
                                        }
                                    >
                                        <span className="md:mr-2 text-xl">
                                            <ion-icon name="grid-outline"></ion-icon>
                                        </span>
                                        <span className="absolute left-[14%] md:left-12 mt-1">
                                            ផ្ទាំងគ្រប់គ្រង
                                        </span>
                                    </NavLink>
                                </li>

                                {/* Courses */}
                                <li className="mb-1">
                                    <NavLink
                                        to="/admin/courses"
                                        className={({ isActive }) =>
                                            isCoursesActive
                                                ? " text-white px-2 p-2 rounded-md bg-blue-600 block"
                                                : "px-2 p-2 text-gray-700 hover:bg-blue-100 hover:text-gray-700 rounded-md transition-colors duration-200 ease-in-out block"
                                        }
                                    >
                                        <span className="md:mr-2 text-xl">
                                            <ion-icon name="newspaper-outline"></ion-icon>
                                        </span>
                                        <span className="absolute left-[14%] md:left-12 mt-1">
                                            វគ្គសិក្សា
                                        </span>
                                    </NavLink>
                                </li>

                                {/* Users (with subroutes active check) */}
                                <li className="mb-1">
                                    <NavLink
                                        to="/admin/users"
                                        className={({ isActive }) =>
                                            isUsersActive
                                                ? " text-white px-2 p-2 bg-blue-600 rounded-md block"
                                                : "px-2 p-2 text-gray-700 hover:bg-blue-100 hover:text-gray-700 rounded-md transition-colors duration-200 ease-in-out block"
                                        }
                                    >
                                        <span className="md:mr-2 text-xl">
                                            <ion-icon name="people-outline"></ion-icon>
                                        </span>
                                        <span className="absolute left-[14%] md:left-12 mt-1">
                                            អ្នកប្រើប្រាស់់
                                        </span>
                                    </NavLink>
                                </li>

                                {/* Reports */}
                                <li className="mb-1">
                                    <NavLink
                                        to="/admin/reports"
                                        className={({ isActive }) =>
                                            isActive
                                                ? " text-white px-2 p-2 bg-blue-600 rounded-md block"
                                                : "px-2 p-2 text-gray-700 hover:bg-blue-100 hover:text-gray-700 rounded-md transition-colors duration-200 ease-in-out block"
                                        }
                                    >
                                        <span className="md:mr-2 text-xl">
                                            <ion-icon name="pie-chart-outline"></ion-icon>
                                        </span>
                                        <span className="absolute left-[14%] md:left-12 mt-1">
                                            របាយការណ៍
                                        </span>
                                    </NavLink>
                                </li>

                                {/* Settings */}
                                <li className="mb-1">
                                    <NavLink
                                        to="/admin/setting-page"
                                        className={({ isActive }) =>
                                            isSettingsActive
                                                ? " text-white px-2 p-2 bg-blue-600 rounded-md block"
                                                : "px-2 p-2 text-gray-700 hover:bg-blue-100 hover:text-gray-700 rounded-md transition-colors duration-200 ease-in-out block"
                                        }
                                    >
                                        <span className="md:mr-2 text-xl">
                                            <ion-icon name="settings-outline"></ion-icon>
                                        </span>
                                        <span className="absolute left-[14%] md:left-12 mt-1">
                                            ការកំណត់់
                                        </span>
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
}
