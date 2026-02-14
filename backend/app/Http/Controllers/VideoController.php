<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Exception;

class VideoController extends Controller
{
    public function index()
    {
        $videos = DB::table('videos')->get();

        foreach ($videos as $video) {
            $video->url = asset('storage/uploads/' . basename($video->filePath));
        }

        return response()->json($videos);
    }

    public function show($course_id)
    {
        $video = DB::table('videos')->where('course_id', $course_id)->first();

        if (!$video) {
            return response()->json(['message' => 'Video not found'], 404);
        }

        $video->url = asset('storage/uploads/' . basename($video->filePath));
        return response()->json($video);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'course_id' => 'required|exists:courses,id',
            'video'     => 'required|mimes:mp4,avi,mov|max:20000',
        ]);

        if ($request->hasFile('video')) {
            $video = $request->file('video');
            $videoPath = $video->storeAs('public/uploads', 'video_' . $validated['course_id'] . '.' . $video->extension());

            DB::table('videos')->insert([
                'course_id' => $validated['course_id'],
                'filePath' => $videoPath,
                'created_at' => now(),
                'updated_at' => now(),
            ]);

            return response()->json(['message' => 'Video uploaded successfully']);
        }

        return response()->json(['message' => 'No video file uploaded'], 400);
    }

    public function update(Request $request, $course_id)
    {
        $validated = $request->validate([
            'video' => 'required|mimes:mp4,avi,mov|max:20000',
        ]);

        $video = DB::table('videos')->where('course_id', $course_id)->first();

        if (!$video) {
            return response()->json(['message' => 'Video not found'], 404);
        }

        if ($request->hasFile('video')) {
            $videoFile = $request->file('video');
            $newPath = $videoFile->storeAs('public/uploads', 'video_' . $course_id . '.' . $videoFile->extension());

            // Delete the old file
            if (file_exists(storage_path('app/' . $video->filePath))) {
                unlink(storage_path('app/' . $video->filePath));
            }

            DB::table('videos')->where('course_id', $course_id)->update([
                'filePath' => $newPath,
                'updated_at' => now(),
            ]);

            return response()->json(['message' => 'Video updated successfully']);
        }

        return response()->json(['message' => 'No video file provided'], 400);
    }

    public function destroy($course_id)
    {
        $video = DB::table('videos')->where('course_id', $course_id)->first();

        if (!$video) {
            return response()->json(['message' => 'Video not found'], 404);
        }

        // Delete the file
        if (file_exists(storage_path('app/' . $video->filePath))) {
            unlink(storage_path('app/' . $video->filePath));
        }

        DB::table('videos')->where('course_id', $course_id)->delete();

        return response()->json(['message' => 'Video deleted successfully']);
    }
}
