/**
 * Initializes the stocks page functionality.
 * @param {App} app - The main application instance.
 */
export function initStocksPage(app) {
    const stockTableBody = document.getElementById('stock-table-body');
    const stockDetailsModal = document.getElementById('stockDetailsModal');
    const closeStockModalBtn = document.getElementById('closeStockModalBtn');
    const stockModalTitle = document.getElementById('stockModalTitle');
    const stockOriginalQty = document.getElementById('stockOriginalQty');
    const stockPostDate = document.getElementById('stockPostDate');
    const stockTotalSold = document.getElementById('stockTotalSold');
    const stockSalesHistoryBody = document.getElementById('stockSalesHistoryBody');

    /**
     * Renders the stock table.
     */
    function renderStockTable() {
        if (!stockTableBody) return;
        stockTableBody.innerHTML = '';

        let stocksForRender = [...app.stocks];

        app.products.forEach(product => {
            if (!app.stocks.some(s => s.productId === product.id)) {
                stocksForRender.push({
                    id: 'new-' + product.id,
                    productId: product.id,
                    originalQty: 0,
                    postDate: 'N/A',
                    sales: []
                });
            }
        });

        stocksForRender.forEach(stock => {
            const product = app.products.find(p => p.id === stock.productId);
            if (!product) return;

            const totalSold = stock.sales.reduce((acc, sale) => acc + sale.qty, 0);
            const remaining = stock.originalQty - totalSold;
            const remainingClass = remaining <= 0 ? 'text-red-600 font-bold' : (remaining < 20 ? 'text-yellow-600 font-semibold' : 'text-gray-900');

            const row = `
                <tr>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-10 w-10"><img class="h-10 w-10 rounded-full object-cover" src="${product.imageUrl}" alt="${product.name}"></div>
                            <div class="ml-4"><div class="text-sm font-medium text-gray-900">${product.name}</div></div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-gray-900">${stock.originalQty}</div></td>
                    <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-green-600">${totalSold}</div></td>
                    <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm ${remainingClass}">${remaining}</div></td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button data-id="${stock.id}" data-productid="${stock.productId}" class="stock-details-btn text-blue-600 hover:text-blue-900" title="Details">
                            View Details
                        </button>
                    </td>
                </tr>
            `;
            stockTableBody.innerHTML += row;
        });
    }

    /**
     * Opens the stock details modal.
     * @param {string|number} stockId - The ID of the stock item.
     * @param {string|number} productId - The ID of the product.
     */
    function openStockDetailsModal(stockId, productId) {
        let stock = app.stocks.find(s => s.id == stockId);
        const product = app.products.find(p => p.id == productId);
        if (!product) return;

        if (!stock) {
            stock = {
                id: 'new-' + productId,
                productId: productId,
                originalQty: 0,
                postDate: new Date().toISOString().split('T')[0],
                sales: []
            };
            const newQty = prompt(`This product is not tracked. Enter an initial quantity to add it to stock:`, 0);
            if (newQty !== null && !isNaN(newQty) && newQty >= 0) {
                stock.originalQty = parseInt(newQty, 10);
                stock.id = Date.now();
                app.stocks.push(stock);
                renderStockTable();
            } else {
                return;
            }
        }

        stockModalTitle.textContent = `Stock Details: ${product.name}`;
        stockOriginalQty.textContent = stock.originalQty;
        stockPostDate.textContent = stock.postDate;

        const totalSold = stock.sales.reduce((acc, sale) => acc + sale.qty, 0);
        stockTotalSold.textContent = totalSold;

        stockSalesHistoryBody.innerHTML = '';
        if (stock.sales.length > 0) {
            [...stock.sales].reverse().forEach(sale => {
                stockSalesHistoryBody.innerHTML += `
                    <tr>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${sale.date}</td>
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${sale.qty}</td>
                    </tr>
                `;
            });
        } else {
            stockSalesHistoryBody.innerHTML = `<tr><td colspan="2" class="px-6 py-4 text-center text-gray-500">No sales history.</td></tr>`;
        }

        stockDetailsModal.classList.remove('hidden');
    }

    function closeStockDetailsModal() {
        stockDetailsModal.classList.add('hidden');
    }

    function handleStockTableClick(event) {
        const button = event.target.closest('button');
        if (button && button.classList.contains('stock-details-btn')) {
            openStockDetailsModal(button.dataset.id, button.dataset.productid);
        }
    }

    // --- INITIALIZATION ---
    renderStockTable();

    // --- EVENT LISTENERS ---
    stockTableBody.addEventListener('click', handleStockTableClick);
    closeStockModalBtn.addEventListener('click', closeStockDetailsModal);
}
