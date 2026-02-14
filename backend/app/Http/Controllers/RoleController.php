<?php

namespace App\Http\Controllers;

use App\Models\Role;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\QueryException;

class RoleController extends Controller
{

    public function index()
    {
        // Get all roles
        $roles = Role::all();

        return response()->json($roles);
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255|unique:roles,name',
                'description' => 'nullable|string|max:255',
            ]);
            
            $role = Role::create([
                'name' => $request->name,
                'description' => $request->description,
            ]);
         
            return response()->json($role, 201); 

        } catch (ValidationException $e) {
           
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422);

        } catch (QueryException $e) {
           
            return response()->json([
                'message' => 'Database error',
                'error' => $e->getMessage(),
            ], 500);

        } catch (\Exception $e) {
           
            return response()->json([
                'message' => 'Something went wrong',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    public function show($id)
    {
        $role = Role::findOrFail($id);

        return response()->json($role);
    }

    public function update(Request $request, $id)
    {
        $role = Role::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255|unique:roles,name,' . $role->id,
            'description' => 'nullable|string|max:255',
        ]);

        $role->update([
            'name' => $request->name,
            'description' => $request->description,
        ]);

        return response()->json($role);
    }

    public function destroy($id)
    {
        try {
            $role = Role::findOrFail($id);

            $role->delete();

            return response()->json(['message' => 'Role deleted successfully'], 200); // 200 means "OK"
        } catch (\Exception $e) {
           
            return response()->json(['message' => 'Failed to delete role. ' . $e->getMessage()], 400); // 400 means "Bad Request"
        }
    }
}
