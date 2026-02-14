<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ActivityUserController extends Controller
{
    public function getActivityUser(Request $request)
    {
        try {
            $limit = $request->get('limit', 5);

            // Get the latest courses with user_id
            $courses = DB::table('courses')
                ->orderBy('created_at', 'desc')
                ->limit($limit)
                ->get();

            if ($courses->isEmpty()) {
                return response()->json(['message' => 'No courses found'], 404);
            }

            // Get all users referenced in the courses
            $userIds = $courses->pluck('user_id')->unique();
            $users = DB::table('users')
                ->whereIn('id', $userIds)
                ->pluck('username', 'id'); // key = id, value = username

            // Preload file uploads
            $fileUploads = DB::table('file_uploads')->get()->keyBy('id');

            $allActivities = [];

            foreach ($courses as $course) {
                $username = $users[$course->user_id] ?? 'Unknown';

                $filePath = $fileUploads[$course->id]->filePath ?? null;
                $fileUrl = $filePath ? asset('storage/uploads/' . basename($filePath)) : null;

                $allActivities[] = [
                    'course_title' => $course->title,
                    'description'  => "{$username}, {$course->description}",
                    'date'         => date('d/m/Y', strtotime($course->created_at)),
                    'icon'         => $fileUrl,
                ];
            }

            return response()->json($allActivities);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Internal Server Error!',
                'error'   => $e->getMessage(),
            ], 500);
        }
    }
}
