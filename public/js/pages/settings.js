/**
 * Initializes the settings page functionality.
 * @param {App} app - The main application instance.
 */
export function initSettingsPage(app) {
    const settingsForm = document.getElementById('settingsForm');
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    const settingsCompanyName = document.getElementById('settingsCompanyName');
    const settingsAdminName = document.getElementById('settingsAdminName');
    const settingsEmail = document.getElementById('settingsEmail');
    const settingsContact = document.getElementById('settingsContact');
    const settingsFbPage = document.getElementById('settingsFbPage');

    /**
     * Loads the settings form with the current data.
     */
    function loadSettingsForm() {
        settingsCompanyName.value = app.settings.companyName;
        settingsAdminName.value = app.settings.adminName;
        settingsEmail.value = app.settings.email;
        settingsContact.value = app.settings.contact;
        settingsFbPage.value = app.settings.fbPage;
    }

    /**
     * Handles the submission of the settings form.
     * @param {Event} event - The form submission event.
     */
    function handleSettingsFormSubmit(event) {
        event.preventDefault();
        app.settings.companyName = settingsCompanyName.value;
        app.settings.adminName = settingsAdminName.value;
        app.settings.email = settingsEmail.value;
        app.settings.contact = settingsContact.value;
        app.settings.fbPage = settingsFbPage.value;

        app.showNotification('Settings saved successfully!', 'success');
    }

    // --- INITIALIZATION ---
    loadSettingsForm();

    // --- EVENT LISTENERS ---
    settingsForm.addEventListener('submit', handleSettingsFormSubmit);
}
