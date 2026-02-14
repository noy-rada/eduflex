<?php

namespace App\Http\Controllers;
use App\Models\PageFeature;
use Illuminate\Http\Request;
use App\Traits\PaginationTrait;
use Exception;

class PageFeatureController extends Controller
{
    use PaginationTrait;
    public function index(Request $request)
    {
        try {

            $pageFeatures = PageFeature::query();
            return $this->apiPaginate($pageFeatures, $request->get('per_page', 10));

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch Page Features', 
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

            $pageFeature = PageFeature::create($request->all());
            return response()->json($pageFeature, 201);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to create Page Feature', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
    public function show(string $id)
    {
        try {
            return response()->json(PageFeature::findOrFail($id));

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Page Feature not found', 
                'message' => $e->getMessage()
            ], 404);
        }
    }
    public function update(Request $request, string $id)
    {
        try {
            $request->validate([
                'name' => 'string|max:255',
                'description' => 'string',
            ]);

            $pageFeature = PageFeature::findOrFail($id);
            $pageFeature->update($request->all());
            return response()->json($pageFeature);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to update Page Feature', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
    public function destroy(string $id)
    {
        try {
            PageFeature::findOrFail($id)->delete();
            return response()->json([
                'message' => 'Page Feature deleted successfully'
            ], 204);

        } catch (Exception $e) {
            return response()->json([
                'error' => 'Failed to delete Page Feature', 
                'message' => $e->getMessage()
            ], 500);
        }
    }
}
