<?php

namespace App\Http\Controllers;

use App\Models\FileUpload;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Exception;
use Illuminate\Support\Facades\Log;

class FileUploadController extends Controller
{
    public function index()
    {
        try {
            $files = FileUpload::all();
            return response()->json([
                'message' => 'Files retrieved successfully!',
                'data' => $files
            ], 200);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to retrieve files', 'message' => $e->getMessage()], 500);
        }
    }

    
    public function store(Request $request)
    {
        try {
            if (!$request->hasFile('filepath')) {
                return response()->json([
                    'message' => 'No file uploaded',
                    'debug' => $request->all()
                ], 400);
            }

            $request->validate([
                'filepath' => 'required|file|mimes:jpg,jpeg,png,mp4,pdf|max:50000',
                'uploadBy' => 'required|string',
            ]);

            $file = $request->file('filepath');
            $filename = $file->getClientOriginalName();
            $path = $file->storeAs('uploads', $filename, 'public');

            $fileRecord = FileUpload::create([
                'filename' => $filename,
                'filepath' => $path,
                'type' => $file->getClientMimeType(),
                'uploadBy' => $request->uploadBy,
            ]);

            return response()->json([
                'message' => 'File uploaded successfully!',
                'filepath' => $fileRecord
            ], 201);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to upload file', 'message' => $e->getMessage()], 500);
        }
    }


    public function show($id)
    {
        try {
            $file = FileUpload::findOrFail($id);
            $path = storage_path("app/public/{$file->filepath}");

            if (!file_exists($path)) {
                return response()->json(['message' => 'File not found'], 404);
            }

            $mimeType = mime_content_type($path);
            $headers = ['Content-Type' => $mimeType];

            if (str_starts_with($mimeType, 'video/')) {
                $headers['Accept-Ranges'] = 'bytes';
            }

            return response()->file($path, $headers);
        } catch (Exception $e) {
            return response()->json(['error' => 'Failed to retrieve file', 'message' => $e->getMessage()], 500);
        }
    }


    public function destroy($id)
    {
        try {
            $file = FileUpload::findOrFail($id);
            Storage::disk('public')->delete($file->filepath);
            $file->delete();

            return response()->json(['message' => 'File deleted successfully!'], 200);
        } catch (Exception $e) {
            Log::error('File deletion failed: ' . $e->getMessage());
            return response()->json(['error' => 'Failed to delete file', 'message' => $e->getMessage()], 500);
        }
    }
}
