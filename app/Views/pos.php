<?= $this->extend('templates/main') ?>

<?= $this->section('content') ?>
<section id="page-pos" class="h-full flex flex-col">
    <header class="container mx-auto mb-6 text-center flex-shrink-0 px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl lg:text-4xl font-bold text-gray-700">Point of Sale System</h1>
        <p id="current-time" class="text-gray-500"></p>
    </header>

    <div class="container mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 overflow-hidden px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8">

        <!-- Left Column: Search and Current Transaction -->
        <div class="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg flex flex-col overflow-hidden">
                <!-- Search Section -->
                <div class="relative mb-6 flex-shrink-0">
                    <h2 class="text-xl font-semibold mb-3">Search Products</h2>
                    <input type="text" id="product-search" placeholder="Start typing product name..." class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all" autocomplete="off">
                    <div id="search-suggestions" class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg hidden max-h-72 overflow-y-auto"></div>
                </div>

                <!-- Current Transaction Section -->
                <div class="flex-1 flex flex-col overflow-hidden">
                    <h2 class="text-xl font-semibold mb-3">Current Transaction</h2>
                    <div class="flex flex-col md:flex-row md:items-center justify-between mb-4 flex-shrink-0">
                        <div class="relative w-full md:w-1/2 mb-2 md:mb-0">
                                <label for="customer-name" class="block text-sm font-medium text-gray-600 mb-1">Customer Name</label>
                                <input type="text" id="customer-name" placeholder="Optional" class="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all">
                        </div>
                        <div class="text-right">
                            <span class="text-lg font-medium text-gray-600">Total:</span>
                            <span id="grand-total" class="text-2xl font-bold text-indigo-600">$0.00</span>
                        </div>
                    </div>

                    <div id="transaction-items-container" class="overflow-y-auto flex-1 modal-content">
                        <table class="min-w-full divide-y divide-gray-200">
                            <thead class="bg-gray-50 sticky top-0">
                                <tr>
                                    <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                                    <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                                    <th scope="col" class="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                                    <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Subtotal</th>
                                    <th scope="col" class="relative px-6 py-3">
                                        <span class="sr-only">Remove</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody id="transaction-items" class="bg-white divide-y divide-gray-200">
                                <tr id="empty-cart-row">
                                    <td colspan="5" class="text-center py-10 text-gray-500">
                                        Scan or search for a product to begin.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="mt-6 flex justify-end flex-shrink-0">
                            <button id="finalize-transaction" class="bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                                Finalize Transaction
                            </button>
                    </div>
                </div>
            </div>

            <!-- Right Column: Today's Transactions -->
            <div class="bg-white p-6 rounded-xl shadow-lg flex flex-col overflow-hidden">
                <h2 class="text-xl font-semibold mb-3 flex-shrink-0">Today's Transactions</h2>
                <div id="todays-transactions-list" class="flex-grow overflow-y-auto border-t border-gray-200 -mx-6 px-6 modal-content">
                    <p id="no-transactions-msg" class="text-center py-10 text-gray-500">No transactions recorded today.</p>
                </div>
                <div class="mt-6 border-t pt-4 flex-shrink-0">
                        <button id="close-day" class="w-full bg-red-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                            Close Day
                        </button>
                </div>
            </div>

    </div>
</section>
<?= $this->endSection() ?>
