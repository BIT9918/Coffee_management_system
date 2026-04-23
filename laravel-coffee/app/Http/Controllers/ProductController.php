<?php

namespace App\Http\Controllers;
use App\Models\Product;
use App\Models\ProductHistory;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    public function index(){
        try{
            $data = Product::all();
            return response()->json([
                'message'=> 'Product fetched successfully',
                'data' => $data
            ]);
        }catch(Exception $e){
            return response()->json([
                'message' => 'Error fetching products',
                'error' => $e->getMessage()
            ]);
        }
    }
    
    public function show($id){
        try{
            $data = Product::find($id);
            if(!$data){
                return response()->json([
                    'message' => 'Product not found'
                ], 404);
            }
            return response()->json([
                'message' => 'Product fetched successfully',
                'data' => $data
            ]);
        }catch(Exception $e){
            return response()->json([
                'message' => 'Error fetching product',
                'error' => $e->getMessage()
            ]);
        }
    }

    public function store(Request $request){
        try{
            $validator = Validator::make($request->all(), [
            'name'        => 'required|string|max:255', // trov tae mean && Jea string && max 255
            'price'       => 'required|numeric|min:0',  // trov tae mean && Number only
            'qty'         => 'required|integer|min:0',  // trov tae mean @@ integer only
            'description' => 'nullable|string',		// ot kor ban && string only
            'image_path' => 'nullable',
            'is_active'   => 'boolean',			// only true ,flase,1 ,0
            'category_id' => 'required|integer', // trov tae mean , Jea integer only
        ]);

        if ($validator->fails()) { 
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors'  => $validator->errors()
            ], 422);
        }
            $productData = $request->except('image_path');

            if ($request->hasFile('image_path')) {
                $path = $request->file('image_path')->store('products', 'public');
                // save filename only
                $productData['image_path'] = basename($path);
            }

            $data = Product::create($productData);

            ProductHistory::create([
                'action' => 'create',
                'new_data' => $data->toArray(),
                'user_id' => 'Admin'
            ]);

            return response()->json([
                'message' => 'Product created successfully',
                'data' => $data
            ]);
        }catch(Exception $e){
            return response()->json([
                'message' => 'Error creating product',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    public function delete($id){
        try{
            $data = Product::find($id);
            if(!$data){
                return response() ->json([
                    'message' => 'Product not found'
                ],404);
            }
            $oldData = $data->toArray();
            $data->delete();

            ProductHistory::create([
                'action' => 'delete',
                'old_data' => $oldData,
                'user_id' => 'Admin'
            ]);

            return response() ->json([
                'message' => 'Product deleted successfully',
                'data' => $data
            ]);
        }catch(Exception $e){
            return response()->json([
                'message' => 'Error deleting product',
                'error' => $e->getMessage()
            ]);
        }
    }

    public function update(Request $request , $id){
        try{
            $validator = Validator::make($request->all(), [
            'name'        => 'required|string|max:255',
            'price'       => 'required|numeric|min:0',
            'qty'         => 'required|integer|min:0',
            'description' => 'nullable|string',
            'image_path'  => 'nullable|image|mimes:jpg,jpeg,png,webp|max:2048',
            'is_active'   => 'boolean',
           'category_id' => 'required|integer',
        ]);

        if ($validator->fails()) { 
            return response()->json([
                'success' => false,
                'message' => 'You miss some Validater required',
                'errors'  => $validator->errors()
            ], 422);
        }

            $data = Product::find($id);
            if(!$data){
                return response()->json([
                    'message' => 'Product not found'
                ],404);
            }
            
            $oldData = $data->toArray();
            $data->update($request->except('image_path'));

            // Handle new image upload
            if ($request->hasFile('image_path')) {
                $path = $request->file('image_path')->store('products', 'public');
                $data->image_path = basename($path);
                $data->save();
            }

            ProductHistory::create([
                'action' => 'update',
                'old_data' => $oldData,
                'new_data' => $data->fresh()->toArray(),
                'user_id' => 'Admin'
            ]);

            return response()->json([
                'message' => 'Product updated successfully',
                'data' => $data
            ]);
        }catch(Exception $e){
            return response()->json([
                'message' => 'Error updating product',
                'error' => $e->getMessage()
            ], 500);
        }
    }
    
    //out

    public function purchase(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'items' => 'required|array|min:1',
                'items.*.id' => 'required|integer|exists:products,id',
                'items.*.quantity' => 'required|integer|min:1',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            DB::beginTransaction();

            foreach ($request->items as $item) {
                $product = Product::lockForUpdate()->find($item['id']);

                if (!$product) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => "Product with ID {$item['id']} not found",
                    ], 404);
                }

                if ($product->qty < $item['quantity']) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => "Not enough stock for \"{$product->name}\". Available: {$product->qty}, Requested: {$item['quantity']}",
                        'product_id' => $product->id,
                        'available_qty' => $product->qty,
                    ], 400);
                }

                $product->qty -= $item['quantity'];
                $product->save();
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Purchase successful! Stock updated.',
            ]);
        } catch (Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error processing purchase',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}