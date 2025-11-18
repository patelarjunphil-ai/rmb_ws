<?php

namespace App\Controllers;

use App\Models\StockModel;

class Stocks extends BaseController
{
    public function index()
    {
        $stockModel = new StockModel();
        $data['stocks'] = $stockModel->findAll();
        $data['page_name'] = 'stocks';
        return view('stocks', $data);
    }
}
