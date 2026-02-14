<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('video_uploads', function (Blueprint $table) {
            $table->id(); // Primary key
            $table->unsignedBigInteger('course_id'); // FK to courses
            $table->string('file_path'); // Video file path
            $table->timestamps(); // created_at and updated_at

            // Optional: Set foreign key constraint
            $table->foreign('course_id')->references('id')->on('courses')->onDelete('cascade');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('video_uploads');
    }
};
