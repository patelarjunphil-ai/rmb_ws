<?php

namespace App\Controllers;

class Pos extends BaseController
{
    public function index()
    {
        $data['page_name'] = 'pos';
        return view('pos', $data);
    }
}
