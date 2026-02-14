<?php

namespace App\Traits;

use Illuminate\Http\JsonResponse;
use Exception;

trait PaginationTrait
{
    /**
     * Standard API Pagination Response with Try-Catch
     */
    public function apiPaginate($query, $perPage = 10): JsonResponse
    {
        try {
            // Ensure perPage is a positive number
            $perPage = max(1, intval($perPage));

            // Get paginated data
            $pagination = $query->paginate($perPage);

            // Format custom API response
            return response()->json([
                'success' => true,
                'message' => 'Data retrieved successfully',
                'data' => $pagination->items(),
                'pages' => [
                    'current_page' => $pagination->currentPage(),
                    'per_page' => $pagination->perPage(),
                    'total' => $pagination->total(),
                    'last_page' => $pagination->lastPage(),
                    'next_page_url' => $pagination->nextPageUrl(),
                    'prev_page_url' => $pagination->previousPageUrl(),
                ]
            ], 200);
        } catch (Exception $e) {
            // Handle errors and return a JSON response
            return response()->json([
                'success' => false,
                'message' => 'An error occurred while retrieving data',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}