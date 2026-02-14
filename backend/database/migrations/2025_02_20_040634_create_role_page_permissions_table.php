<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{

    public function up(): void
    {
        Schema::create('role_page_permissions', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('role_id'); // Foreign key for the role
            $table->unsignedBigInteger('page_feature_id'); // Foreign key for page feature
            $table->unsignedBigInteger('page_permission_id'); // Foreign key for page permission
            $table->timestamps();
    
            // Foreign key constraints
            $table->foreign('role_id')->references('id')->on('roles')->onDelete('cascade');
            $table->foreign('page_feature_id')->references('id')->on('page_features')->onDelete('cascade');
            $table->foreign('page_permission_id')->references('id')->on('page_permissions')->onDelete('cascade');
        });
    }


    public function down(): void
    {
        Schema::dropIfExists('role_page_permissions');
    }
};
