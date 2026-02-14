<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;
use Exception;
use Illuminate\Support\Facades\DB;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        try {
            // Retrieve all courses with their category and user relationships
            $courses = Course::with('category', 'user')->get();

            // Retrieve all file uploads and video uploads
            $fileUploads = DB::table('file_uploads')->get()->keyBy('id');
            $videoUploads = DB::table('video_uploads')->get()->groupBy('course_id');

            $allCourses = [];

            foreach ($courses as $course) {
                // Get image and video URLs
                $image = $fileUploads->get($course->id);
                $videos = $videoUploads->get($course->id, collect());

                $imageUrl = $image ? asset('storage/uploads/' . basename($image->filePath)) : null;
                $videoUrl = $videos->isNotEmpty()
                    ? asset('storage/uploads/' . basename($videos->first()->file_path))
                    : null;

                // Add course data to the response
                $allCourses[] = [
                    'id' => $course->id,
                    'title' => $course->title,
                    'subtitle' => $course->subtitle,
                    'level' => $course->level,
                    'learn' => $course->learn,
                    'description' => $course->description,
                    'date' => $course->date,
                    'created_at' => date('d/m/Y', strtotime($course->created_at)),
                    'updated_at' => date('d/m/Y', strtotime($course->updated_at)),
                    'image' => $imageUrl,
                    'video' => $videoUrl,
                    'user_id' => $course->user_id,
                    'user' => $course->user,
                ];
            }

            return response()->json($allCourses);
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
            // Validate the request input
            $validated = $request->validate([
                'title'       => 'required|string|max:255',
                'subtitle'    => 'nullable|string|max:255',
                'level'       => 'required|string|max:255',
                'learn'       => 'nullable|string|max:255',
                'description' => 'required|string|max:255',
                'department'  => 'nullable|string|max:255',
                'date'        => 'required|date',
                'user_id'     => 'required|exists:users,id',
                'image'       => 'nullable|mimes:jpeg,png,jpg,gif|max:2048', // Image upload validation
                'video'       => 'nullable|mimes:mp4,avi,mov|max:10000', // Video upload validation
            ]);

            // Create the course entry
            $course = Course::create($validated);

            // Handle Image Upload
            if ($request->hasFile('image')) {
                $image = $request->file('image');
                $filename = 'image_' . $course->id . '.' . $image->extension();
                $imagePath = $image->storeAs('public/uploads', $filename);

                // Save image data to file_uploads table
                DB::table('file_uploads')->insert([
                    'id'        => $course->id,
                    'filePath'  => $imagePath,
                    'filename'  => $filename,
                    'type'      => 'image',                        // <-- set type
                    'uploadBy'  => $course->user->username ?? 'admin', // <-- or set manually
                    'created_at'=> now(),
                    'updated_at'=> now(),
                ]);
            }

            // Handle Video Upload
            if ($request->hasFile('video')) {
                $video = $request->file('video');
                $filename = 'video_' . $course->id . '.' . $video->extension();
                $videoPath = $video->storeAs('public/uploads', $filename);

                // Save video data to video_uploads table
                DB::table('video_uploads')->insert([
                    'course_id' => $course->id,
                    'file_path' => $videoPath,
                    'created_at' => now(),
                    'updated_at' => now(),
                ]);
            }

            return response()->json($course, 200);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to create course', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            // Fetch the course with its relationships (category, details, and user)
            $course = Course::with('category', 'details', 'user')->find($id);

            // If course is not found, return 404 response
            if (!$course) {
                return response()->json(['message' => 'Course not found'], 404);
            }

            // Get file upload info if it exists for the course
            $image = DB::table('file_uploads')->where('id', $id)->first();
            $video = DB::table('video_uploads')->where('course_id', $id)->first();

            // Get image and video URLs
            $imageUrl = $image ? asset('storage/uploads/' . basename($image->filePath)) : null;
            $videoUrl = $video ? asset('storage/uploads/' . basename($video->file_path)) : null;

            // Add the file URL to the course object (for icon)
            $course->image = $imageUrl;
            $course->video = $videoUrl;

            // Return the course details with the file URL
            return response()->json($course);
        } catch (Exception $e) {
            // Catch any exceptions and return a generic error message with status 500
            return response()->json([
                'error' => 'Error fetching course', 
                'message' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            // Validate the request input
            $validated = $request->validate([
                'title'       => 'required|string|max:255',
                'subtitle'    => 'nullable|string|max:255',
                'level'       => 'required|string|max:255',
                'department'  => 'nullable|string|max:255',
                'description' => 'required|string|max:255',
                'learn'       => 'nullable|string|max:255',
                'date'        => 'required|date',
                'image'       => 'nullable|mimes:jpeg,png,jpg,gif|max:2048', // Image upload validation
                'video'       => 'nullable|mimes:mp4,avi,mov|max:10000', // Video upload validation
            ]);

            // Find the course and update its attributes
            $course = Course::find($id);
            if (!$course) {
                return response()->json(['message' => 'Course not found'], 404);
            }

            $course->update($validated);

            // Handle Image Upload (if exists)
            if ($request->hasFile('image')) {
                $image = $request->file('image');
                $filename = 'image_' . $course->id . '.' . $image->extension();
                $imagePath = $image->storeAs('public/uploads', $filename);

                // Update image data in the file_uploads table
                DB::table('file_uploads')->updateOrInsert(
                    ['id' => $course->id], // Check if course already has an image
                    ['filePath' => $imagePath]
                );
            }

            // Handle Video Upload (if exists)
            if ($request->hasFile('video')) {
                $video = $request->file('video');
                $filename = 'video_' . $course->id . '.' . $video->extension();
                $videoPath = $video->storeAs('public/uploads', $filename);

                // Update video data in the video_uploads table
                DB::table('video_uploads')->updateOrInsert(
                    ['course_id' => $course->id], // Check if the course already has a video
                    ['file_path' => $videoPath]
                );
            }

            return response()->json($course);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to update course', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $course = Course::find($id);
            if (!$course) {
                return response()->json(['message' => 'Course not found'], 404);
            }

            // Delete associated image and video files
            $fileUpload = DB::table('file_uploads')->where('id', $course->id)->first();
            if ($fileUpload && file_exists(storage_path('app/public/uploads/' . basename($fileUpload->filePath)))) {
                unlink(storage_path('app/public/uploads/' . basename($fileUpload->filePath)));
            }

            $videoUpload = DB::table('video_uploads')->where('course_id', $course->id)->first();
            if ($videoUpload && file_exists(storage_path('app/public/uploads/' . basename($videoUpload->file_path)))) {
                unlink(storage_path('app/public/uploads/' . basename($videoUpload->file_path)));
            }

            // Delete the course
            $course->delete();

            return response()->json(['message' => 'Course deleted successfully']);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to delete course', 'message' => $e->getMessage()], 500);
        }
    }
}
