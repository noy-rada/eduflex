import React from "react";

// components
import CardToolBar from "../../components/Cards/Courses/CardToolBar";
import CardEvents from "../../components/Cards/Courses/CardEvents";
import PaginationCourse from "../../components/Paginations/PaginationCourse";

export default function CourseAssign() {
    return (
        <>
            <div className="grid grid-rows-[auto,auto,1fr] mx-8 font-suwannaphum text-sm">
                {/* Breadcrumb */}
                <div className="text-md mb-3">
                    <p>ទំព័រដើម / ព្រឹត្តិការណ៍</p>
                </div>

                {/* Tool Bar */}
                <div className="">
                    <CardToolBar/>
                </div>

                {/* Content Area with Cards */}
                <div className="bg-white shadow-md rounded-md mt-2 h-3/5">
                    <div className="">
                        <CardEvents/>
                    </div>
                </div>

                {/* Pagination */}
                {/* <div className="flex justify-center items-center mt-7 w-full">
                    <div className="flex items-center gap-2 p-2 bg-white shadow-sm rounded-md border border-gray-200">
                        <PaginationCourse />
                    </div>
                </div> */}
            </div>
        </>
    )
}