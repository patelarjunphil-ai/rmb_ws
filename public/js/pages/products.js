/**
 * Initializes the products page functionality.
 * @param {App} app - The main application instance.
 */
export function initProductsPage(app) {
    const productTableBody = document.getElementById('product-table-body');
    const addProductBtn = document.getElementById('addProductBtn');
    const testNotifyBtn = document.getElementById('testNotifyBtn');

    // Modal elements
    const productModal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const cancelBtn = document.getElementById('cancelBtn');
    const saveBtn = document.getElementById('saveBtn');
    const productForm = document.getElementById('productForm');

    // Form inputs
    const productIdInput = document.getElementById('productId');
    const productNameInput = document.getElementById('productName');
    const productPriceInput = document.getElementById('productPrice');
    const productCategoryInput = document.getElementById('productCategory');
    const productStatusInput = document.getElementById('productStatus');
    const productDescriptionInput = document.getElementById('productDescription');
    const productImageInput = document.getElementById('productImage');
    const imagePreview = document.getElementById('imagePreview');
    const imageUrlStorage = document.getElementById('imageUrlStorage');
    const settingFeatured = document.getElementById('settingFeatured');
    const settingOnSale = document.getElementById('settingOnSale');
    const imageWidthInput = document.getElementById('imageWidth');
    const imageHeightInput = document.getElementById('imageHeight');

    // View Modal
    const viewModal = document.getElementById('viewModal');
    const viewCloseBtn = document.getElementById('viewCloseBtn');
    const viewModalTitle = document.getElementById('viewModalTitle');
    const viewImage = document.getElementById('viewImage');
    const viewName = document.getElementById('viewName');
    const viewPrice = document.getElementById('viewPrice');
    const viewCategory = document.getElementById('viewCategory');
    const viewStatus = document.getElementById('viewStatus');
    const viewDescription = document.getElementById('viewDescription');
    const viewSettings = document.getElementById('viewSettings');
    const viewImageReq = document.getElementById('viewImageReq');

    // Delete Modal
    const deleteModal = document.getElementById('deleteModal');
    const cancelDeleteBtn = document.getElementById('cancelDeleteBtn');
    const confirmDeleteBtn = document.getElementById('confirmDeleteBtn');
    const deleteProductIdInput = document.getElementById('deleteProductId');

    /**
     * Populates the category dropdown in the product modal.
     */
    function populateCategoryDropdown() {
        productCategoryInput.innerHTML = '<option value="">Select a category</option>';
        app.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            productCategoryInput.appendChild(option);
        });
    }

    /**
     * Renders the product table.
     */
    function renderTable() {
        productTableBody.innerHTML = '';
        if (app.products.length === 0) {
             productTableBody.innerHTML = `<tr><td colspan="5" class="px-6 py-10 text-center text-gray-500">No products found.</td></tr>`;
             return;
        }
        app.products.forEach(product => {
            const statusClass = product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
            const row = `
                <tr>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-10 w-10"><img class="h-10 w-10 rounded-full object-cover" src="${product.imageUrl}" alt="${product.name}"></div>
                            <div class="ml-4"><div class="text-sm font-medium text-gray-900">${product.name}</div></div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-gray-900">${app.formatCurrency(product.price)}</div></td>
                    <td class="px-6 py-4 whitespace-nowrap"><div class="text-sm text-gray-900">${product.category}</div></td>
                    <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass}">${product.status}</span></td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                        <button data-id="${product.id}" class="view-btn text-blue-600 hover:text-blue-900" title="View"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
                        <button data-id="${product.id}" class="edit-btn text-yellow-600 hover:text-yellow-900" title="Edit"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button>
                        <button data-id="${product.id}" class="delete-btn text-red-600 hover:text-red-900" title="Delete"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                    </td>
                </tr>
            `;
            productTableBody.innerHTML += row;
        });
    }

    function openProductModal() {
        productForm.reset();
        productIdInput.value = '';
        imagePreview.src = 'https://placehold.co/100x100/e2e8f0/9ca3af?text=Preview';
        imageUrlStorage.value = '';
        settingFeatured.checked = false;
        settingOnSale.checked = false;
        modalTitle.textContent = 'Add New Product';
        productModal.classList.remove('hidden');
    }

    function closeProductModal() {
        productModal.classList.add('hidden');
    }

    function handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
            imagePreview.src = URL.createObjectURL(file);
        }
    }

    async function handleFormSubmit(event) {
        event.preventDefault();
        const formData = new FormData();
        formData.append('id', productIdInput.value);
        formData.append('name', productNameInput.value);
        formData.append('price', productPriceInput.value);
        formData.append('category', productCategoryInput.value);
        formData.append('status', productStatusInput.value);
        formData.append('description', productDescriptionInput.value);

        const settings = [];
        if (settingFeatured.checked) settings.push('Featured');
        if (settingOnSale.checked) settings.push('On Sale');
        formData.append('settings', settings);

        formData.append('imgWidth', imageWidthInput.value);
        formData.append('imgHeight', imageHeightInput.value);

        if (productImageInput.files[0]) {
            formData.append('image', productImageInput.files[0]);
        }

        try {
            const response = await fetch('/products/save', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();
            if (result.success) {
                app.showNotification('Product saved successfully!', 'success');
                // This is a simple way to refresh the data. A more robust solution
                // might fetch the updated product list and re-render.
                window.location.reload();
            } else {
                app.showNotification('Error saving product.', 'error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            app.showNotification('An unexpected error occurred.', 'error');
        }
    }

    function openViewModal(id) {
        const product = app.products.find(p => p.id == id);
        if (!product) return;
        viewModalTitle.textContent = product.name;
        viewImage.src = product.imageUrl;
        viewImage.alt = product.name;
        viewName.textContent = product.name;
        viewPrice.textContent = app.formatCurrency(product.price);
        viewCategory.textContent = product.category;
        viewDescription.textContent = product.description || 'N/A';
        viewStatus.textContent = product.status;
        viewStatus.className = 'px-3 py-1 rounded-full text-sm font-medium ' + (product.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800');
        viewSettings.textContent = product.settings.length > 0 ? product.settings.join(', ') : 'None';
        let reqText = (product.imgWidth && product.imgHeight) ? `Min. ${product.imgWidth}px (W) x ${product.imgHeight}px (H)` : 'N/A';
        viewImageReq.textContent = reqText;
        viewModal.classList.remove('hidden');
    }

    function openEditModal(id) {
        const product = app.products.find(p => p.id == id);
        if (!product) return;
        productForm.reset();
        productIdInput.value = product.id;
        productNameInput.value = product.name;
        productPriceInput.value = product.price;
        productCategoryInput.value = product.category;
        productStatusInput.value = product.status;
        productDescriptionInput.value = product.description;
        imagePreview.src = product.imageUrl;
        imageUrlStorage.value = product.imageUrl;
        imageWidthInput.value = product.imgWidth || '';
        imageHeightInput.value = product.imgHeight || '';
        settingFeatured.checked = product.settings.includes('Featured');
        settingOnSale.checked = product.settings.includes('On Sale');
        modalTitle.textContent = 'Edit Product';
        productModal.classList.remove('hidden');
    }

    function openDeleteModal(id) {
        deleteProductIdInput.value = id;
        deleteModal.classList.remove('hidden');
    }

    function handleTableClick(event) {
        const button = event.target.closest('button');
        if (!button) return;
        const id = button.dataset.id;
        if (!id) return;

        if (button.classList.contains('view-btn')) openViewModal(id);
        else if (button.classList.contains('edit-btn')) openEditModal(id);
        else if (button.classList.contains('delete-btn')) openDeleteModal(id);
    }

    function confirmDelete() {
        const id = deleteProductIdInput.value;
        if (!id) return;
        app.products = app.products.filter(p => p.id != id);

        deleteModal.classList.add('hidden');
        renderTable();
        app.showNotification('Product deleted successfully.', 'error');
    }

    // --- INITIALIZATION ---
    populateCategoryDropdown();
    renderTable();

    // --- EVENT LISTENERS ---
    addProductBtn.addEventListener('click', openProductModal);
    testNotifyBtn.addEventListener('click', () => app.showNotification('This is a test notification!', 'success'));
    closeModalBtn.addEventListener('click', closeProductModal);
    cancelBtn.addEventListener('click', closeProductModal);
    productForm.addEventListener('submit', handleFormSubmit);
    productImageInput.addEventListener('change', handleImageUpload);
    productTableBody.addEventListener('click', handleTableClick);
    viewCloseBtn.addEventListener('click', () => viewModal.classList.add('hidden'));
    cancelDeleteBtn.addEventListener('click', () => deleteModal.classList.add('hidden'));
    confirmDeleteBtn.addEventListener('click', confirmDelete);
}
