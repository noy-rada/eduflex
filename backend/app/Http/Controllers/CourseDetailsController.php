<?php

namespace App\Http\Controllers;

use App\Models\CourseDetails;
use Illuminate\Http\Request;
use Exception;

class CourseDetailsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            $courseDetails = CourseDetails::with('course')->get();
            return response()->json($courseDetails);
        } catch (Exception $e) {
            return response()->json(['error' => 'Something went wrong', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'course_id' => 'required|exists:courses,id',
                'learn' => 'required|string',
                'description' => 'required|string',
            ]);

            $courseDetail = CourseDetails::create($validated);
            return response()->json($courseDetail, 201);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to create course detail', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $courseDetail = CourseDetails::with('course')->find($id);
            
            if (!$courseDetail) {
                return response()->json(['message' => 'Course Detail not found'], 404);
            }

            return response()->json($courseDetail);
        } catch (Exception $e) {
            return response()->json(['error' => 'Error fetching course detail', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $validated = $request->validate([
                'learn' => 'required|string',
                'description' => 'required|string',
            ]);

            $courseDetail = CourseDetails::find($id);
            if (!$courseDetail) {
                return response()->json(['message' => 'Course Detail not found'], 404);
            }

            $courseDetail->update($validated);
            return response()->json($courseDetail);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to update course detail', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $courseDetail = CourseDetails::find($id);
            if (!$courseDetail) {
                return response()->json(['message' => 'Course Detail not found'], 404);
            }

            $courseDetail->delete();
            return response()->json(['message' => 'Course Detail deleted successfully']);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to delete course detail', 'message' => $e->getMessage()], 500);
        }
    }
}
