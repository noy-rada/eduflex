<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Video extends Model
{
    use HasFactory;

    // Specify the correct table name (video_uploads)
    protected $table = 'video_uploads'; 

    // Define relationship with Course
    public function course()
    {
        return $this->belongsTo(Course::class);
    }
}
