<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Course;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Exception;

class LastCoursesController extends Controller
{
    /**
     * Return the latest X courses with basic details.
     */
    public function getLastCourses(Request $request)
    {
        try {
            // Default limit = 5
            $limit = $request->get('limit', 5);

            // Get latest courses with relationships
            $courses = Course::with('category', 'user')
                ->orderBy('created_at', 'desc')
                ->limit($limit)
                ->get();

            if ($courses->isEmpty()) {
                return response()->json(['message' => 'No courses found'], 404);
            }

            // Fetch related uploads
            $fileUploads = DB::table('file_uploads')->get()->keyBy('id');
            $videoUploads = DB::table('video_uploads')->get()->groupBy('course_id');

            $allCourses = [];

            foreach ($courses as $course) {
                $image = $fileUploads->get($course->id);
                $videos = $videoUploads->get($course->id, collect());

                $imageUrl = $image ? asset('storage/uploads/' . basename($image->filePath)) : null;
                $videoUrl = $videos->isNotEmpty()
                    ? asset('storage/uploads/' . basename($videos->first()->file_path))
                    : null;

                $allCourses[] = [
                    'id'          => $course->id,
                    'title'       => $course->title,
                    'subtitle'    => $course->subtitle,
                    'level'       => $course->level,
                    'description' => $course->description,
                    'created_at'  => $course->created_at->format('d/m/Y'),
                    'updated_at'  => $course->updated_at->format('d/m/Y'),
                    'icon'        => $imageUrl,
                    'video'       => $videoUrl,
                    'category'    => $course->category->name ?? null,
                    'user'        => $course->user,
                ];
            }

            return response()->json($allCourses);
        } catch (Exception $e) {
            return response()->json([
                'message' => 'Something went wrong',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }
}
