<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    use HasFactory;
    public function users()
    {
        return $this->hasMany(User::class); // A role can have many users
    }

    public function pagePermissions()
    {
        return $this->hasMany(RolePagePermission::class); // A role can have many page permissions
    }

    public function pageFeatures()
    {
        return $this->belongsToMany(PageFeature::class, 'role_page_permissions');
    }
    protected $fillable = ['name','description'];
}