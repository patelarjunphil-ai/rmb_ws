/**
 * Initializes the Point of Sale (POS) page functionality.
 * @param {App} app - The main application instance.
 */
export function initPosPage(app) {
    let currentTransactionItems = [];
    let todaysTransactions = [];

    const productSearchInput = document.getElementById('product-search');
    const searchSuggestions = document.getElementById('search-suggestions');
    const transactionItemsBody = document.getElementById('transaction-items');
    const emptyCartRow = document.getElementById('empty-cart-row');
    const grandTotalEl = document.getElementById('grand-total');
    const customerNameInput = document.getElementById('customer-name');
    const finalizeBtn = document.getElementById('finalize-transaction');
    const todaysTransactionsList = document.getElementById('todays-transactions-list');
    const noTransactionsMsg = document.getElementById('no-transactions-msg');
    const closeDayBtn = document.getElementById('close-day');
    const timeEl = document.getElementById('current-time');

    const posModal = document.getElementById('posConfirmationModal');
    const posModalTitle = document.getElementById('posModalTitle');
    const posModalMessage = document.getElementById('posModalMessage');
    const posModalConfirm = document.getElementById('posModalConfirm');
    const posModalCancel = document.getElementById('posModalCancel');
    let posConfirmCallback = null;

    const updateTime = () => {
        if (timeEl) {
            const now = new Date();
            timeEl.textContent = now.toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hour12: true });
        }
    };

    const renderSuggestions = (filteredProducts) => {
        if (filteredProducts.length === 0) {
            searchSuggestions.classList.add('hidden');
            return;
        }
        searchSuggestions.innerHTML = filteredProducts.map(p => `
            <div class="p-3 hover:bg-indigo-100 cursor-pointer flex items-center gap-4 suggestion-item" data-product-id="${p.id}">
                <img src="${p.imageUrl}" alt="${p.name}" class="w-12 h-12 object-cover rounded-md">
                <div>
                    <div class="font-semibold">${p.name}</div>
                    <div class="text-sm text-gray-600">${app.formatCurrency(p.price)}</div>
                </div>
            </div>
        `).join('');
        searchSuggestions.classList.remove('hidden');
    };

    const addItemToTransaction = (productId) => {
        const product = app.products.find(p => p.id == productId);
        if (!product) {
            app.showNotification('Error: Product data not found.', 'error');
            return;
        }

        if (product.status === 'Inactive') {
            app.showNotification('This product is inactive and cannot be sold.', 'error');
            return;
        }

        const stockItem = app.stocks.find(s => s.productId == product.id);
        if (!stockItem) {
            app.showNotification('This product is not tracked in stock.', 'error');
            return;
        }

        const totalSold = stockItem.sales.reduce((acc, sale) => acc + sale.qty, 0);
        const remainingStock = stockItem.originalQty - totalSold;

        const existingItemInCart = currentTransactionItems.find(item => item.id == productId);
        const qtyInCart = existingItemInCart ? existingItemInCart.quantity : 0;

        if (remainingStock <= qtyInCart) {
            app.showNotification('Product is out of stock!', 'error');
            return;
        }

        if (existingItemInCart) {
            existingItemInCart.quantity++;
        } else {
            currentTransactionItems.push({ ...product, quantity: 1 });
        }

        renderCurrentTransaction();
        productSearchInput.value = '';
        searchSuggestions.classList.add('hidden');
        productSearchInput.focus();
    };

    const renderCurrentTransaction = () => {
        transactionItemsBody.innerHTML = '';
        let grandTotal = 0;

        if (currentTransactionItems.length === 0) {
            transactionItemsBody.appendChild(emptyCartRow);
            finalizeBtn.disabled = true;
        } else {
            finalizeBtn.disabled = false;
            currentTransactionItems.forEach(item => {
                const subtotal = item.price * item.quantity;
                grandTotal += subtotal;
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-10 w-10">
                                <img class="h-10 w-10 rounded-full object-cover" src="${item.imageUrl}" alt="${item.name}">
                            </div>
                            <div class="ml-4">
                                <div class="text-sm font-medium text-gray-900">${item.name}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-center">${app.formatCurrency(item.price)}</td>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center justify-center">
                            <button class="quantity-change p-1 rounded-full bg-gray-200 hover:bg-gray-300" data-id="${item.id}" data-change="-1">-</button>
                            <input type="number" value="${item.quantity}" class="w-16 text-center mx-2 border rounded" data-id="${item.id}" min="1">
                            <button class="quantity-change p-1 rounded-full bg-gray-200 hover:bg-gray-300" data-id="${item.id}" data-change="1">+</button>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">${app.formatCurrency(subtotal)}</td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button class="remove-item text-red-600 hover:text-red-900" data-id="${item.id}">Remove</button>
                    </td>
                `;
                transactionItemsBody.appendChild(row);
            });
        }
        grandTotalEl.textContent = app.formatCurrency(grandTotal);
    };

    const updateQuantity = (productId, change) => {
        const item = currentTransactionItems.find(i => i.id == productId);
        if (!item) return;

        const stockItem = app.stocks.find(s => s.productId == item.id);
        const totalSold = stockItem ? stockItem.sales.reduce((acc, sale) => acc + sale.qty, 0) : 0;
        const remainingStock = stockItem ? stockItem.originalQty - totalSold : 0;

        let newQuantity;
        if (typeof change === 'object') { // from input
            newQuantity = parseInt(change.value, 10);
        } else { // from button
            newQuantity = item.quantity + change;
        }

        if (newQuantity > remainingStock) {
            app.showNotification(`Not enough stock. Only ${remainingStock} remaining.`, 'error');
            item.quantity = remainingStock;
            if (item.quantity <= 0) {
                removeItem(productId);
            }
        } else {
            if (typeof change === 'object') {
                item.quantity = newQuantity > 0 ? newQuantity : 1;
            } else {
                item.quantity += change;
            }
        }

        if (item.quantity <= 0) {
            removeItem(productId);
        }
        renderCurrentTransaction();
    };

    const removeItem = (productId) => {
        currentTransactionItems = currentTransactionItems.filter(item => item.id != productId);
        renderCurrentTransaction();
    };

    const finalizeTransaction = () => {
        if (currentTransactionItems.length === 0) return;

        const transaction = {
            id: `T${Date.now()}`,
            timestamp: new Date(),
            customerName: customerNameInput.value || 'N/A',
            items: [...currentTransactionItems],
            total: currentTransactionItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        };

        transaction.items.forEach(itemInCart => {
            const stockItem = app.stocks.find(s => s.productId == itemInCart.id);
            if (stockItem) {
                stockItem.sales.push({
                    date: transaction.timestamp.toISOString().split('T')[0],
                    qty: itemInCart.quantity
                });
            }
        });

        todaysTransactions.push(transaction);
        app.allTimeSales.push(transaction);
        currentTransactionItems = [];
        customerNameInput.value = '';

        renderCurrentTransaction();
        renderTodaysTransactions();
    };

    const renderTodaysTransactions = () => {
        if (todaysTransactions.length === 0) {
            noTransactionsMsg.style.display = 'block';
            todaysTransactionsList.innerHTML = '';
            closeDayBtn.disabled = true;
        } else {
            noTransactionsMsg.style.display = 'none';
            closeDayBtn.disabled = false;
            todaysTransactionsList.innerHTML = todaysTransactions
                .slice()
                .reverse()
                .map(t => `
                <div class="border-b border-gray-200 py-4">
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="font-semibold">${t.customerName}</p>
                            <p class="text-xs text-gray-500">${t.timestamp.toLocaleTimeString()}</p>
                        </div>
                        <p class="font-bold text-lg text-green-600">${app.formatCurrency(t.total)}</p>
                    </div>
                    <div class="mt-2 text-sm text-gray-600">
                        ${t.items.map(i => `<span>${i.quantity}x ${i.name}</span>`).join('<br>')}
                    </div>
                </div>
            `).join('');
        }
    };

    const showPOSModal = (title, message, onConfirm) => {
        posModalTitle.textContent = title;
        posModalMessage.textContent = message;
        posConfirmCallback = onConfirm;

        posModal.classList.remove('hidden');
        posModal.classList.add('flex');
        setTimeout(() => {
            posModal.querySelector('div[class*="transform"]').classList.remove('scale-95', 'opacity-0');
        }, 10);
    };

    const hidePOSModal = () => {
        posModal.querySelector('div[class*="transform"]').classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            posModal.classList.add('hidden');
            posModal.classList.remove('flex');
            posConfirmCallback = null;
        }, 200);
    };

    productSearchInput.addEventListener('keyup', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 1) {
            searchSuggestions.classList.add('hidden');
            return;
        }
        const filtered = app.products.filter(p => p.name.toLowerCase().includes(query) && p.status === 'Active');
        renderSuggestions(filtered);
    });

    document.addEventListener('click', (e) => {
        if (!productSearchInput.contains(e.target) && !searchSuggestions.contains(e.target)) {
            searchSuggestions.classList.add('hidden');
        }
    });

    searchSuggestions.addEventListener('click', (e) => {
        const item = e.target.closest('.suggestion-item');
        if (item) {
            addItemToTransaction(parseInt(item.dataset.productId, 10));
        }
    });

    transactionItemsBody.addEventListener('click', e => {
        const target = e.target;
        if (target.classList.contains('quantity-change')) {
            updateQuantity(parseInt(target.dataset.id, 10), parseInt(target.dataset.change, 10));
        } else if (target.classList.contains('remove-item')) {
            removeItem(parseInt(target.dataset.id, 10));
        }
    });

    transactionItemsBody.addEventListener('change', e => {
         if(e.target.type === 'number') {
             updateQuantity(parseInt(e.target.dataset.id, 10), { value: e.target.value });
         }
    });

    finalizeBtn.addEventListener('click', () => {
        showPOSModal(
            'Finalize Transaction',
            'Are you sure you want to complete this transaction?',
            () => {
                finalizeTransaction();
                hidePOSModal();
            }
        );
    });

    closeDayBtn.addEventListener('click', () => {
        const totalSales = todaysTransactions.reduce((sum, t) => sum + t.total, 0);
        const transactionCount = todaysTransactions.length;
        showPOSModal(
            'Close Day',
            `You completed ${transactionCount} transactions today for a total of ${app.formatCurrency(totalSales)}. Are you sure? This will clear the list.`,
            () => {
                todaysTransactions = [];
                renderTodaysTransactions();
                hidePOSModal();
                app.showNotification('Day closed. Today\'s transactions cleared.', 'success');
            }
        );
    });

    posModalConfirm.addEventListener('click', () => {
        if (posConfirmCallback) posConfirmCallback();
    });
    posModalCancel.addEventListener('click', hidePOSModal);

    setInterval(updateTime, 1000);
    updateTime();
    renderCurrentTransaction();
    renderTodaysTransactions();
}
