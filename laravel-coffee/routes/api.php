<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::post('/register', [App\Http\Controllers\AuthController::class, 'register']);
Route::post('/login', [App\Http\Controllers\AuthController::class, 'login']);

//inside middleware
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/product-history', [App\Http\Controllers\ProductHistoryController::class, 'index']);
    Route::get('/products', [App\Http\Controllers\ProductController::class, 'index']);
    Route::get('/products/{id}', [App\Http\Controllers\ProductController::class, 'show']);
    Route::post('/products', [App\Http\Controllers\ProductController::class, 'store']);
    Route::delete('/products/{id}', [App\Http\Controllers\ProductController::class, 'delete']);
    Route::put('/products/{id}', [App\Http\Controllers\ProductController::class, 'update']);
    Route::post('/products/{id}', [App\Http\Controllers\ProductController::class, 'update']);
    Route::post('/purchase', [App\Http\Controllers\ProductController::class, 'purchase']);
    Route::post('/logout', [App\Http\Controllers\AuthController::class, 'logout']);
});
