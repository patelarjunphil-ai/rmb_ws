<?= $this->extend('templates/main') ?>

<?= $this->section('content') ?>
<section id="page-profile" class="p-4 sm:p-6 lg:p-8">
    <h1 class="text-3xl font-bold text-gray-800 mb-6">My Profile</h1>
    <div class="bg-white p-6 md:p-8 rounded-lg shadow-md max-w-2xl mx-auto">
        <form id="profileForm">
            <div class="space-y-6">
                <div class="flex items-center space-x-4">
                    <img class="h-16 w-16 rounded-full object-cover" src="https://placehold.co/100x100/e2e8f0/64748b?text=User" alt="User avatar">
                    <div>
                        <label for="profileImage" class="cursor-pointer bg-white border border-gray-300 rounded-md shadow-sm py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-50">
                            Change Photo
                        </label>
                        <input id="profileImage" name="profileImage" type="file" class="sr-only">
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label for="profileFullName" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" id="profileFullName" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
                    </div>
                    <div>
                        <label for="profileEmail" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input type="email" id="profileEmail" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
                    </div>
                </div>
                <div class="border-t border-gray-200 pt-6">
                    <p class="text-lg font-semibold text-gray-800">Change Password</p>
                    <p class="text-sm text-gray-500 mb-4">Leave blank to keep your current password.</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label for="profileNewPassword" class="block text-sm font-medium text-gray-700 mb-1">New Password</label>
                            <input type="password" id="profileNewPassword" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
                        </div>
                        <div>
                            <label for="profileConfirmPassword" class="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
                            <input type="password" id="profileConfirmPassword" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition">
                        </div>
                    </div>
                </div>
            </div>
            <!-- Form Footer -->
            <div class="flex justify-end mt-8 pt-6 border-t border-gray-200">
                <button id="saveProfileBtn" type="submit" class="w-full sm:w-auto bg-blue-600 text-white px-6 py-2.5 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-200">
                    Save Profile
                </button>
            </div>
        </form>
    </div>
</section>
<?= $this->endSection() ?>

<script>
    window.profile = <?= json_encode($profile) ?>;
</script>
