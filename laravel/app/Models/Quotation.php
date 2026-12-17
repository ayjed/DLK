<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Quotation extends Model
{
    protected $fillable = ['reference', 'created_by', 'items', 'total_minor', 'valid_until', 'terms', 'status', 'sent_at', 'responded_at', 'response_note', 'responded_by'];

    protected function casts(): array
    {
        return ['items' => 'array', 'total_minor' => 'integer', 'valid_until' => 'date', 'sent_at' => 'datetime', 'responded_at' => 'datetime'];
    }

    public function enquiry(): BelongsTo
    {
        return $this->belongsTo(Enquiry::class);
    }

    public function responder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'responded_by');
    }

    public static function money(int $minor): string
    {
        return 'NGN '.number_format(intdiv($minor, 100)).'.'.str_pad((string) ($minor % 100), 2, '0', STR_PAD_LEFT);
    }
}
