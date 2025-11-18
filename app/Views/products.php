<?= $this->extend('templates/main') ?>

<?= $this->section('content') ?>
<section id="page-products" class="p-4 sm:p-6 lg:p-8">
    <!-- This is the container from our original product_admin.html -->
    <div>
        <h1 class="text-3xl font-bold text-gray-800 mb-6">Product Management</h1>
        <!-- Toolbar -->
        <div class="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <button id="addProductBtn" class="w-full sm:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-200">
                Add New Product
            </button>
            <button id="testNotifyBtn" class="w-full sm:w-auto bg-green-500 text-white px-5 py-2.5 rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 transition duration-200">
                Test Notification
            </button>
        </div>
        <!-- Product Table -->
        <div class="bg-white shadow-lg rounded-xl overflow-hidden">
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-gray-200">
                    <thead class="bg-gray-50">
                        <tr>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody id="product-table-body" class="bg-white divide-y divide-gray-200">
                        <!-- Product rows will be injected by JavaScript -->
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    <!-- End of original container -->
</section>
<?= $this->endSection() ?>

<script>
    window.products = <?= json_encode($products) ?>;
    window.categories = <?= json_encode($categories) ?>;
</script>
