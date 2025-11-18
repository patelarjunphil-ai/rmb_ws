<?php

namespace App\Controllers;

class Dashboard extends BaseController
{
    public function index()
    {
        $data['page_name'] = 'dashboard';
        return view('dashboard', $data);
    }
}
