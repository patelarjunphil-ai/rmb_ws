/**
 * Initializes the users page functionality.
 * @param {App} app - The main application instance.
 */
export function initUsersPage(app) {
    const userTableBody = document.getElementById('user-table-body');
    const addUserBtn = document.getElementById('addUserBtn');

    // Modal elements
    const userModal = document.getElementById('userModal');
    const userModalTitle = document.getElementById('userModalTitle');
    const closeUserModalBtn = document.getElementById('closeUserModalBtn');
    const cancelUserBtn = document.getElementById('cancelUserBtn');
    const saveUserBtn = document.getElementById('saveUserBtn');
    const userForm = document.getElementById('userForm');

    // Form inputs
    const userIdInput = document.getElementById('userId');
    const userNameInput = document.getElementById('userName');
    const userEmailInput = document.getElementById('userEmail');
    const userRoleInput = document.getElementById('userRole');
    const userStatusInput = document.getElementById('userStatus');

    // View Modal
    const viewUserModal = document.getElementById('viewUserModal');
    const viewUserCloseBtn = document.getElementById('viewUserCloseBtn');
    const viewUserModalTitle = document.getElementById('viewUserModalTitle');
    const viewUserImage = document.getElementById('viewUserImage');
    const viewUserName = document.getElementById('viewUserName');
    const viewUserEmail = document.getElementById('viewUserEmail');
    const viewUserRole = document.getElementById('viewUserRole');
    const viewUserStatus = document.getElementById('viewUserStatus');

    // Delete Modal
    const deleteUserModal = document.getElementById('deleteUserModal');
    const cancelDeleteUserBtn = document.getElementById('cancelDeleteUserBtn');
    const confirmDeleteUserBtn = document.getElementById('confirmDeleteUserBtn');
    const deleteUserIdInput = document.getElementById('deleteUserId');

    /**
     * Renders the user table.
     */
    function renderUserTable() {
        userTableBody.innerHTML = '';
        if (app.users.length === 0) {
             userTableBody.innerHTML = `<tr><td colspan="4" class="px-6 py-10 text-center text-gray-500">No users found.</td></tr>`;
             return;
        }
        app.users.forEach(user => {
            const statusClass = user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
            const roleClass = user.role === 'Admin' ? 'bg-blue-100 text-blue-800' : (user.role === 'Editor' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800');
            const row = `
                <tr>
                    <td class="px-6 py-4 whitespace-nowrap">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-10 w-10"><img class="h-10 w-10 rounded-full object-cover" src="${user.avatar}" alt="${user.name}"></div>
                            <div class="ml-4">
                                <div class="text-sm font-medium text-gray-900">${user.name}</div>
                                <div class="text-sm text-gray-500">${user.email}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${roleClass}">${user.role}</span></td>
                    <td class="px-6 py-4 whitespace-nowrap"><span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusClass}">${user.status}</span></td>
                    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3">
                        <button data-id="${user.id}" class="user-view-btn text-blue-600 hover:text-blue-900" title="View"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
                        <button data-id="${user.id}" class="user-edit-btn text-yellow-600 hover:text-yellow-900" title="Edit"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg></button>
                        <button data-id="${user.id}" class="user-delete-btn text-red-600 hover:text-red-900" title="Delete"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                    </td>
                </tr>
            `;
            userTableBody.innerHTML += row;
        });
    }

    function openUserModal() {
        userForm.reset();
        userIdInput.value = '';
        userModalTitle.textContent = 'Add New User';
        userModal.classList.remove('hidden');
    }

    function closeUserModal() {
        userModal.classList.add('hidden');
    }

    function handleUserFormSubmit(event) {
        event.preventDefault();
        const id = userIdInput.value;
        const userData = {
            name: userNameInput.value,
            email: userEmailInput.value,
            role: userRoleInput.value,
            status: userStatusInput.value,
        };

        if (id) {
            const index = app.users.findIndex(u => u.id == id);
            if (index !== -1) {
                app.users[index] = { ...app.users[index], ...userData };
                app.showNotification('User updated successfully!', 'success');
            }
        } else {
            userData.id = Date.now();
            userData.avatar = `https://placehold.co/100x100/dbeafe/1d4ed8?text=${userData.name.substring(0, 2).toUpperCase()}`;
            app.users.push(userData);
            app.showNotification('User added successfully!', 'success');
        }

        closeUserModal();
        renderUserTable();
    }

    function openViewUserModal(id) {
        const user = app.users.find(u => u.id == id);
        if (!user) return;
        viewUserModalTitle.textContent = user.name;
        viewUserImage.src = user.avatar;
        viewUserImage.alt = user.name;
        viewUserName.textContent = user.name;
        viewUserEmail.textContent = user.email;
        viewUserRole.textContent = user.role;
        viewUserStatus.textContent = user.status;
        viewUserStatus.className = 'px-3 py-1 rounded-full text-sm font-medium ' + (user.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800');
        viewUserModal.classList.remove('hidden');
    }

    function openEditUserModal(id) {
        const user = app.users.find(u => u.id == id);
        if (!user) return;
        userForm.reset();
        userIdInput.value = user.id;
        userNameInput.value = user.name;
        userEmailInput.value = user.email;
        userRoleInput.value = user.role;
        userStatusInput.value = user.status;
        userModalTitle.textContent = 'Edit User';
        userModal.classList.remove('hidden');
    }

    function openDeleteUserModal(id) {
        deleteUserIdInput.value = id;
        deleteUserModal.classList.remove('hidden');
    }

    function handleUserTableClick(event) {
        const button = event.target.closest('button');
        if (!button) return;
        const id = button.dataset.id;
        if (!id) return;

        if (button.classList.contains('user-view-btn')) openViewUserModal(id);
        else if (button.classList.contains('user-edit-btn')) openEditUserModal(id);
        else if (button.classList.contains('user-delete-btn')) openDeleteUserModal(id);
    }

    function confirmUserDelete() {
        const id = deleteUserIdInput.value;
        if (!id) return;
        app.users = app.users.filter(u => u.id != id);
        deleteUserModal.classList.add('hidden');
        renderUserTable();
        app.showNotification('User deleted successfully.', 'error');
    }

    // --- INITIALIZATION ---
    renderUserTable();

    // --- EVENT LISTENERS ---
    addUserBtn.addEventListener('click', openUserModal);
    closeUserModalBtn.addEventListener('click', closeUserModal);
    cancelUserBtn.addEventListener('click', closeUserModal);
    userForm.addEventListener('submit', handleUserFormSubmit);
    userTableBody.addEventListener('click', handleUserTableClick);
    viewUserCloseBtn.addEventListener('click', () => viewUserModal.classList.add('hidden'));
    cancelDeleteUserBtn.addEventListener('click', () => deleteUserModal.classList.add('hidden'));
    confirmDeleteUserBtn.addEventListener('click', confirmUserDelete);
}
