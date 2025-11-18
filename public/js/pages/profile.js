/**
 * Initializes the profile page functionality.
 * @param {App} app - The main application instance.
 */
export function initProfilePage(app) {
    const profileForm = document.getElementById('profileForm');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    const profileFullName = document.getElementById('profileFullName');
    const profileEmail = document.getElementById('profileEmail');
    const profileNewPassword = document.getElementById('profileNewPassword');
    const profileConfirmPassword = document.getElementById('profileConfirmPassword');

    /**
     * Loads the profile form with the current user's data.
     */
    function loadProfileForm() {
        profileFullName.value = app.profile.fullName;
        profileEmail.value = app.profile.email;
        profileNewPassword.value = '';
        profileConfirmPassword.value = '';
    }

    /**
     * Handles the submission of the profile form.
     * @param {Event} event - The form submission event.
     */
    function handleProfileFormSubmit(event) {
        event.preventDefault();
        if (profileNewPassword.value !== profileConfirmPassword.value) {
            app.showNotification('Passwords do not match.', 'error');
            return;
        }

        app.profile.fullName = profileFullName.value;
        app.profile.email = profileEmail.value;

        // In a real app, you'd also handle the password change here

        app.showNotification('Profile updated successfully!', 'success');
        profileNewPassword.value = '';
        profileConfirmPassword.value = '';
    }

    // --- INITIALIZATION ---
    loadProfileForm();

    // --- EVENT LISTENERS ---
    profileForm.addEventListener('submit', handleProfileFormSubmit);
}
