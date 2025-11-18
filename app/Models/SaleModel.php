<?php

namespace App\Models;

use CodeIgniter\Model;

class SaleModel extends Model
{
    protected $table = 'sales';
    protected $primaryKey = 'id';
    protected $allowedFields = [
        'stock_id',
        'date',
        'qty',
    ];
    protected $useTimestamps = true;
}
