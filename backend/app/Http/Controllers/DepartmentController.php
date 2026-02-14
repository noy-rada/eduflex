<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use Illuminate\Database\QueryException;

class DepartmentController extends Controller
{
    public function index()
    {
        try {
            $departments = Department::all();
            return response()->json($departments);

        }catch(\Exception $e){
            return response()->json([
                'message' => 'Something went wrong',
                'error' => $e->getMessage(),
            ], 500); 
        }

    }

    public function store(Request $request)
    {
        try{
            
             $request->validate([
                'name' => 'required|string|max:255|unique:departments,name',
                'description' => 'nullable|string|max:255',
            ]);

           
            $department = Department::create([
                'name' => $request->name,
                'description' => $request->description,
            ]);

           
            return response()->json($department, 201);
        
        }catch (ValidationException $e){
             
             return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->errors(),
            ], 422); 
        
        }catch (QueryException $e) {
            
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


     /**
     * Display the specified Department.
     */


    public function show($id)
    {
        // Find Department by ID
        $department = Department::findOrFail($id);

        return response()->json($department);
    }

    /**
     * Update the specified Department in storage.
     */
    public function update(Request $request, $id)
    {
        // Find Department by ID
        $department = Department::findOrFail($id);

        // Validate request data
        $request->validate([
            'name' => 'required|string|max:255|unique:departments,name,' . $department->id,
            'description' => 'nullable|string|max:255',
        ]);

        // Update Department
        $department->update([
            'name' => $request->name,
            'description' => $request->description,
        ]);

        return response()->json($department);
    }

    /**
     * Remove the specified Department from storage.
     */
    public function destroy($id)
    {
        try {
            // Find Department by ID
            $department = Department::findOrFail($id);

            // Delete Department
            $department->delete();

            // Return success response with a message
            return response()->json(['message' => 'Department deleted successfully'], 200); // 200 means "OK"
        } catch (\Exception $e) {
            // Return fail response with the error message
            return response()->json(['message' => 'Failed to delete department. ' . $e->getMessage()], 400); // 400 means "Bad Request"
        }
    }
}