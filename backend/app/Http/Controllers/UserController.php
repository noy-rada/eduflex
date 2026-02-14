<?php

namespace App\Http\Controllers;

use App\Models\User;
use Dotenv\Exception\ValidationException;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

class UserController extends Controller
{

    public function index()
    {
        try {
            $users = User::all();
            return response()->json($users, 200);

        }catch(\Exception $e){
            return response()->json([
                'message' => 'Something went wrong',
                'error' => $e->getMessage(),
            ], 500); 
        }
    }

    public function register(Request $request)
    {
        try {
            // Validate the request data
            $validatedData = $request->validate([
                'firstname'    => 'required|string|max:255',
                'lastname'     => 'required|string|max:255',
                'email'        => 'required|email|unique:users,email',
                'password'     => 'required|string|min:4',
                'gender'       => 'nullable|string',
                'dob'          => 'nullable|date',
                'username'     => 'nullable|string|max:255',
                'usertype'     => 'nullable|string',
                'status'       => 'nullable|string',
                'phone'        => 'nullable|string',
                'department'   => 'nullable|string',
                'role'         => 'nullable|string',
            ]);
    
            // Create the user
            $user = User::create([
                'firstname'  => $validatedData['firstname'],
                'lastname'   => $validatedData['lastname'],
                'email'      => $validatedData['email'],
                'password'   => Hash::make($validatedData['password']),
                'gender'     => $validatedData['gender'] ?? null,
                'dob'        => $validatedData['dob'] ?? null,
                'username'   => $validatedData['username'] ?? null,
                'usertype'   => $validatedData['usertype'] ?? null,
                'status'     => $validatedData['status'] ?? null,
                'phone'      => $validatedData['phone'] ?? null,
                'department' => $validatedData['department'] ?? null,
                'role'       => $validatedData['role'] ?? null,
            ]);
    
            return response()->json([
                'message' => 'User registered successfully!',
                'user' => $user,
            ], 200);
    
        } catch (ValidationException $e) {
            
            return response()->json([
                'message' => 'Validation failed',
                'errors' => $e->getMessage(),
            ], 422);
        } catch (\Exception $e) {
          
            Log::error('User Registration Failed', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
    
            return response()->json([
                'message' => 'Registration failed due to an internal error.',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    public function show(string $id)
    {
        try {
            $users = User::findOrFail($id);
            return response()->json($users, 200);

        }catch(\Exception $e){
            return response()->json([
                'message' => 'Something went wrong',
                'error' => $e->getMessage(),
            ], 500); 
        }
    }

    public function update(Request $request, string $id)
    {

        try {
            $user = User::find($id);
            if (!$user) {
                return response()->json(['message' => 'User not found'], 404);
            }
    
            $validatedData = $request->validate([
                'firstname'    => 'sometimes|string|max:255',
                'lastname'     => 'sometimes|string|max:255',
                'email'        => 'sometimes|email|unique:users,email,' . $id,
                'password'     => 'sometimes|string|min:4',
                'gender'       => 'nullable|string',
                'dob'          => 'nullable|date',
                'username'     => 'nullable|string|max:255',
                'usertype'     => 'nullable|string',
                'status'       => 'nullable|string',
                'phone'        => 'nullable|string',
                'department'   => 'nullable|string',
                'role'         => 'nullable|string',
            ]);
    
            if (isset($validatedData['password'])) {
                $validatedData['password'] = Hash::make($validatedData['password']);
            }
    
            $user->update($validatedData);
            return response()->json(['message' => 'User updated successfully', 'user' => $user], 200);
          

        }catch(\Exception $e){
            return response()->json([
                'message' => 'Something went wrong',
                'error' => $e->getMessage(),
            ], 500); 
        }
    }

    public function destroy(string $id)
    {
        try {
            $users = User::findOrFail($id);
            $users->delete();
            return response()->json(['message' => 'User deleted successfully'], 200); 

        } catch (\Exception $e) {
           
            return response()->json(['message' => 'Failed to delete role. ' . $e->getMessage()], 400); // 400 means "Bad Request"
        }
    }
}
