<?php
namespace App\Http\Controllers;

use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\CourseDetailsController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\PageFeatureController;
use App\Http\Controllers\PagePermissionController;
use App\Http\Controllers\Dashboard\ActivityUserController;
use App\Http\Controllers\Dashboard\LastCoursesController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\FileUploadController;

//User Management
Route::get('/users', [UserController::class, 'index']);
Route::post('/users', [UserController::class, 'register']);
Route::get('/users/{id}', [UserController::class, 'show']); 
Route::put('/users/{id}', [UserController::class, 'update']); 
Route::delete('/users/{id}', [UserController::class, 'destroy']); 

//Route API Role
Route::get('/roles', [RoleController::class, 'index']); 
Route::post('/roles', [RoleController::class, 'store']);     
Route::get('/roles/{id}', [RoleController::class, 'show']); 
Route::put('/roles/{id}', [RoleController::class, 'update']); 
Route::delete('/roles/{id}', [RoleController::class, 'destroy']); 

//Route API Department
Route::get('/departments', [DepartmentController::class, 'index']);     
Route::post('/departments', [DepartmentController::class, 'store']);     
Route::get('/departments/{id}', [DepartmentController::class, 'show']);  
Route::put('/departments/{id}', [DepartmentController::class, 'update']); 
Route::delete('/departments/{id}', [DepartmentController::class, 'destroy']); 

//Route API Courses
Route::apiResource('courses', CourseController::class);
Route::apiResource('courses_details', CourseDetailsController::class);

//Route API Category
Route::get('/categories', [CategoryController::class, 'index']);
Route::post('/categories', [CategoryController::class, 'store']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::put('/categories/{id}', [CategoryController::class, 'update']);
Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);

// Page Management
Route::apiResource('pageFeatures', PageFeatureController::class);
Route::apiResource('pagePermissions', PagePermissionController::class);

// Dashboard API
Route::get('/activity-user', [ActivityUserController::class, 'getActivityUser']);
Route::get('/last-courses', [LastCoursesController::class, 'getLastCourses']);

// File Upload
Route::apiResource('fileUpload', FileUploadController::class);

//Authentication
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
});
Route::get('/videos', [VideoController::class, 'index']);
Route::get('/videos/{course_id}', [VideoController::class, 'show']);
Route::post('/videos', [VideoController::class, 'store']);
Route::put('/videos/{course_id}', [VideoController::class, 'update']);
Route::delete('/videos/{course_id}', [VideoController::class, 'destroy']);
