<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');
$routes->get('/dashboard', 'Dashboard::index');
$routes->get('/products', 'Products::index');
$routes->get('/users', 'Users::index');
$routes->get('/stocks', 'Stocks::index');
$routes->get('/pos', 'Pos::index');
$routes->get('/profile', 'Profile::index');
$routes->get('/settings', 'Settings::index');
$routes->post('/products/save', 'Products::save');
