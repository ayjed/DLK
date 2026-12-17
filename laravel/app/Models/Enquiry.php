<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enquiry extends Model
{
    protected $fillable = ['reference', 'kind', 'channel', 'name', 'email', 'phone', 'organisation', 'message', 'items', 'status'];

    protected function casts(): array
    {
        return ['items' => 'array'];
    }
}
