<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class RolePagePermission extends Model
{
    use HasFactory;

    protected $fillable = ['role_id', 'page_feature_id', 'page_permission_id'];

    public function role()
    {
        return $this->belongsTo(Role::class);
    }

    public function pageFeature()
    {
        return $this->belongsTo(PageFeature::class);
    }

    public function pagePermission()
    {
        return $this->belongsTo(PagePermission::class);
    }
    
}
