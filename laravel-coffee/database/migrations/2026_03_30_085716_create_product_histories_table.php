<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('product_histories', function (Blueprint $table) {
            $table->id();
            $table->string('action'); // 'create', 'update', 'delete'
            $table->json('old_data')->nullable(); // Snapshot of data before change
            $table->json('new_data')->nullable(); // Snapshot of data after change
            $table->string('user_id')->nullable(); // Who made the action 
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('product_histories');
    }
};
