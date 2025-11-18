<?php

namespace App\Models;

use CodeIgniter\Model;

class StockModel extends Model
{
    protected $table = 'stocks';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'product_id',
        'original_qty',
        'post_date',
    ];
    protected $useTimestamps = true;
}
