<?php

namespace App\Http\Controllers;

use App\Models\ProductHistory;
use Exception;
use Illuminate\Http\Request;

class ProductHistoryController extends Controller
{
    public function index()
    {
        try {
            $data = ProductHistory::orderBy('created_at', 'desc')->get();
            return response()->json([
                'success' => true,
                'message' => 'History fetched successfully',
                'data' => $data
            ]);
        } catch (Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error fetching history',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
