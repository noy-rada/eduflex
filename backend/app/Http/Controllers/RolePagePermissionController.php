<?php

namespace App\Http\Controllers;

use App\Models\RolePagePermission;
use Illuminate\Http\Request;
use Exception;

class RolePagePermissionController extends Controller
{
    public function index()
    {
        try {
            return response()->json(RolePagePermission::with([
                'role', 
                'pageFeature', 
                'pagePermission'
                ])->get());

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch Role Page Permissions', 
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'role_id' => 'required|exists:roles,id',
                'page_feature_id' => 'required|exists:page_features,id',
                'page_permission_id' => 'required|exists:page_permissions,id',
            ]);

            return response()->json(RolePagePermission::create($request->all()), 201);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to create Role Page Permission', 
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function show($id)
    {
        try {
            return response()->json(RolePagePermission::with([
                'role', 
                'pageFeature', 
                'pagePermission'
                ])->findOrFail($id));

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Role Page Permission not found', 
                'message' => $e->getMessage()
            ], 404);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $request->validate([
                'role_id' => 'exists:roles,id',
                'page_feature_id' => 'exists:page_features,id',
                'page_permission_id' => 'exists:page_permissions,id',
            ]);

            $rolePagePermission = RolePagePermission::findOrFail($id);
            $rolePagePermission->update($request->all());
            return response()->json($rolePagePermission);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to update Role Page Permission', 
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function destroy($id)
    {
        try {
            RolePagePermission::findOrFail($id)->delete();
            return response()->json([
                'message' => 'Role Page Permission deleted successfully'
            ], 204);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to delete Role Page Permission', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
