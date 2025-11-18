<?php

namespace App\Controllers;

use App\Models\SettingModel;

class Settings extends BaseController
{
    public function index()
    {
        $settingModel = new SettingModel();
        $data['settings'] = $settingModel->findAll();
        $data['page_name'] = 'settings';
        return view('settings', $data);
    }
}
