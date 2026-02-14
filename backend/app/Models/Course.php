<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = ['title', 'subtitle', 'learn', 'description', 'user_id', 'level', 'department', 'date'];

    public function category()
    {
        return $this->belongsTo(Categories::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function details()
    {
        return $this->hasOne(CourseDetails::class);
    }
    public function video()
    {
        return $this->hasOne(Video::class); // Change 'Video' to 'VideoUpload'
    }

}
