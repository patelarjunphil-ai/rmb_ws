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

    public function save()
    {
        $productModel = new ProductModel();
        $id = $this->request->getPost('id');
        $data = [
            'name' => $this->request->getPost('name'),
            'price' => $this->request->getPost('price'),
            'category' => $this->request->getPost('category'),
            'status' => $this->request->getPost('status'),
            'description' => $this->request->getPost('description'),
            'settings' => json_encode($this->request->getPost('settings')),
            'imgWidth' => $this->request->getPost('imgWidth'),
            'imgHeight' => $this->request->getPost('imgHeight'),
        ];

        $img = $this->request->getFile('image');
        if ($img && $img->isValid() && !$img->hasMoved()) {
            $newName = $img->getRandomName();
            $img->move(WRITEPATH . 'uploads', $newName);
            $data['imageUrl'] = $newName;
        }

        if ($id) {
            $productModel->update($id, $data);
        } else {
            $productModel->save($data);
        }

        return $this->response->setJSON(['success' => true]);
    }
}
