import React from "react";
import Flag from "../../assets/images/Khmer_language.png";
import { Bell } from "lucide-react";

// Views
import ProfileMenu from "../../views/profiles/ProfileMenu";

export default function Navbar() {
    return (
        <>
            {/* Navbar */}
            <nav className="fixed top-0 left-0 z-10 w-full bg-white shadow-xl items-center p-2 justify-between">
                <div className="w-full mx-auto flex justify-between items-center flex-wrap px-4 md:px-10">

                    {/* Search Bar */}
                    <form className="flex-grow flex justify-center md:w-auto w-full mb-2 md:mb-0">
                        <div className="relative w-full max-w-md">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                                <i className="fas fa-search" />
                            </span>
                            <input
                                type="text"
                                placeholder="Search your course..."
                                className="w-full pl-10 pr-4 py-2 text-sm text-gray-600 placeholder-gray-400 bg-white border border-gray-300 rounded-2xl shadow focus:outline-none"
                            />
                        </div>
                    </form>

                    {/* User Controls */}
                    <ul className="flex items-center space-x-4">
                        {/* Flag */}
                        <li>
                            <button className="p-0 focus:outline-none">
                                <img
                                    src={Flag}
                                    alt="flag"
                                    className="h-6 w-6 rounded-full border"
                                />
                            </button>
                        </li>

                        {/* Notifications */}
                        <li>
                            <button className="p-1 text-gray-600 focus:outline-none">
                                <Bell className="h-6 w-6" />
                            </button>
                        </li>

                        {/* Profile */}
                        <li>
                            <button className="p-0 focus:outline-none">
                                <ProfileMenu />
                            </button>
                        </li>
                    </ul>
                </div>
            </nav>
            {/* End Navbar */}
        </>
    );
}
