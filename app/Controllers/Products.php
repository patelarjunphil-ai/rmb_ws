<?php

namespace App\Controllers;

use App\Models\ProductModel;
use App\Models\CategoryModel;

class Products extends BaseController
{
    public function index()
    {
        $productModel = new ProductModel();
        $categoryModel = new CategoryModel();
        $data['products'] = $productModel->findAll();
        $data['categories'] = $categoryModel->findAll();
        $data['page_name'] = 'products';
        return view('products', $data);
    }
}
