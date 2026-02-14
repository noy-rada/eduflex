<?php

namespace App\Http\Controllers;

use App\Models\PagePermission;
use Exception;
use Illuminate\Http\Request;

class PagePermissionController extends Controller
{
    public function index()
    {
        try {
            return response()->json(PagePermission::all());

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch Page Permissions', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
    public function store(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'description' => 'nullable|string',
            ]);

            return response()->json(PagePermission::create($request->all()), 201);
        } 
        catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to create Page Permission', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
    public function show(string $id)
    {
        try {
            return response()->json(PagePermission::findOrFail($id));
        }
        catch (Exception $e) {
            return response()->json([
                'error' => 'Page Permission not found', 
                'message' => $e->getMessage()
            ], 404);
        }
    }
    public function update(Request $request, string $id)
    {
        try {
            $request->validate([
                'name' => 'string|max:255',
                'description' => 'string|nullable',
            ]);

            $pagePermission = PagePermission::findOrFail($id);
            $pagePermission->update($request->all());

            return response()->json($pagePermission);
        } 
        catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to update Page Permission', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
    public function destroy(string $id)
    {
        try {
            PagePermission::findOrFail($id)->delete();

            return response()->json(['message' => 'Page Permission deleted successfully'], 204);
        } 
        catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to delete Page Permission', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
