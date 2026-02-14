<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PageFeature extends Model
{
    use HasFactory;
    protected $fillable = ['name', 'description'];

    public function pagePermissions()
    {
        return $this->belongsToMany(PagePermission::class, 'role_page_permissions');
    }

    public function roles()
    {
        return $this->belongsToMany(Role::class, 'role_page_permissions');
    }
    
}
