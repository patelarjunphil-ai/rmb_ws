<?php

namespace App\Controllers;

use App\Models\UserModel;

class Profile extends BaseController
{
    public function index()
    {
        $userModel = new UserModel();
        // Assuming the logged in user has an ID of 1
        $data['profile'] = $userModel->find(1);
        $data['page_name'] = 'profile';
        return view('profile', $data);
    }
}
