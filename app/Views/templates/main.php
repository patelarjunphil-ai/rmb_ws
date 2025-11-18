<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <!-- Load Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Use Inter font family -->
    <style>
        body {
            font-family: 'Inter', sans-serif;
        }
        /* Custom scrollbar for modal and main content */
        main::-webkit-scrollbar {
            width: 8px;
        }
        main::-webkit-scrollbar-thumb {
            background-color: #cbd5e1;
            border-radius: 4px;
        }
        main::-webkit-scrollbar-track {
            background-color: #f1f5f9;
        }

        /* Simple transition for the notification */
        #notification {
            transition: transform 0.3s ease-in-out, opacity 0.3s ease-in-out;
        }
        .notification-hidden {
            transform: translateX(100%);
            opacity: 0;
        }
        .notification-visible {
            transform: translateX(0);
            opacity: 1;
        }

        /* Sidebar transitions */
        #sidebar {
            transition: all 0.3s ease-in-out;
        }
        #sidebar-overlay {
            transition: opacity 0.3s ease-in-out;
        }
    </style>
    <!-- Preconnect for Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body class="bg-gray-100 text-gray-900" data-page="<?= $page_name ?>">

    <div class="flex h-screen bg-gray-100">
        <!-- Sidebar Overlay (for mobile) -->
        <div id="sidebar-overlay" class="fixed inset-0 bg-black bg-opacity-50 z-30 hidden lg:hidden"></div>

        <!-- Sidebar -->
        <aside id="sidebar" class="fixed inset-y-0 left-0 bg-white w-64 shadow-xl z-40 transform -translate-x-full lg:translate-x-0 flex flex-col">
            <!-- Logo -->
            <div class="flex items-center justify-center h-16 bg-white border-b flex-shrink-0">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.25278C12 6.25278 15.5254 3 19.5 3C23.4746 3 24 6.25278 24 6.25278C24 6.25278 24 14.3731 12 21C0 14.3731 0 6.25278 0 6.25278C0 6.25278 0.525381 3 4.5 3C8.47462 3 12 6.25278 12 6.25278Z"></path></svg>
                <span class="ml-2 text-xl font-bold text-gray-800">MyCompany</span>
            </div>

            <!-- Navigation -->
            <nav class="py-4 flex-1 overflow-y-auto">
                <a href="/dashboard" data-page="dashboard" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'dashboard') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- Dashboard Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                    <span class="ml-3">Dashboard</span>
                </a>
                <a href="/products" data-page="products" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'products') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- Products Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>
                    <span class="ml-3">Products</span>
                </a>
                <a href="/users" data-page="users" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'users') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- Users Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3M15 21a2 2 0 002-2v-1m-4-5a2 2 0 012-2h3a2 2 0 012 2v3a2 2 0 01-2 2h-3a2 2 0 01-2-2v-3z"></path></svg>
                    <span class="ml-3">Users</span>
                </a>
                <a href="/stocks" data-page="stocks" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'stocks') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- Stocks Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg>
                    <span class="ml-3">Stocks</span>
                </a>

                <!-- Point of Sale Link -->
                <a href="/pos" data-page="pos" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'pos') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- POS Icon (Cash Register) -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
                    <span class="ml-3">Point of Sale</span>
                </a>

                <!-- Divider -->
                <div class="px-6 py-2">
                    <hr class="border-gray-200">
                </div>

                <a href="/profile" data-page="profile" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'profile') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- Profile Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                    <span class="ml-3">Profile</span>
                </a>
                <a href="/settings" data-page="settings" class="nav-link flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 <?= ($page_name === 'settings') ? 'bg-gray-100 font-semibold' : '' ?>">
                    <!-- Settings Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    <span class="ml-3">Settings</span>
                </a>
            </nav>

            <!-- Logout Button -->
            <div class="mt-auto p-4 border-t border-gray-200">
                <a href="#" id="logoutBtn" class="nav-link flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 rounded-lg">
                    <!-- Logout Icon -->
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    <span class="ml-3">Logout</span>
                </a>
            </div>
        </aside>

        <!-- Main Content -->
        <div class="flex-1 flex flex-col overflow-hidden lg:ml-64">
            <!-- Header -->
            <header class="flex justify-between items-center h-16 bg-white border-b px-4">
                <!-- Mobile Menu Button -->
                <button id="sidebar-toggle-btn" class="text-gray-500 hover:text-gray-700 lg:hidden">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                </button>

                <!-- Placeholder for search or other header items -->
                <div class="flex-1"></div>

                <!-- Profile Dropdown -->
                <div class="relative">
                    <button class="flex items-center space-x-2">
                        <img class="h-8 w-8 rounded-full object-cover" src="https://placehold.co/100x100/e2e8f0/64748b?text=User" alt="User avatar">
                        <span class="hidden md:inline text-gray-700">Admin User</span>
                    </button>
                    <!-- Dropdown menu (hidden for simplicity) -->
                </div>
            </header>

            <!-- Page Content -->
            <main id="main-content" class="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100">
                <?= $this->renderSection('content') ?>
            </main>
        </div>
    </div>

    <!-- Notification Toast -->
    <div id="notification" class="notification-hidden fixed top-5 right-5 w-auto max-w-sm p-4 rounded-lg shadow-xl z-50">
        <p id="notification-message" class="text-white">Success!</p>
    </div>

    <script type="module" src="/js/main.js"></script>

</body>
</html>
