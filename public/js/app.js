/**
 * Represents the main application class.
 * This class is responsible for initializing the application, managing data,
 * and handling page-specific logic.
 */
export class App {
    /**
     * Initializes the application.
     */
    constructor() {
        // Data for the application
        this.products = window.products || [];
        this.categories = window.categories || [];
        this.users = window.users || [];
        this.stocks = window.stocks || [];
        this.allTimeSales = [];
        this.settings = window.settings || {};
        this.profile = window.profile || {};

        this.notificationTimer = null;

        this.initSidebar();
        this.initPage();
    }

    /**
     * Initializes the sidebar and navigation functionality.
     */
    initSidebar() {
        const sidebar = document.getElementById('sidebar');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const sidebarToggleBtn = document.getElementById('sidebar-toggle-btn');
        const logoutBtn = document.getElementById('logoutBtn');

        const toggleSidebar = () => {
            sidebar.classList.toggle('-translate-x-full');
            sidebarOverlay.classList.toggle('hidden');
        };

        if(sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', toggleSidebar);
        if(sidebarOverlay) sidebarOverlay.addEventListener('click', toggleSidebar);

        if(logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showNotification('You have been logged out.', 'success');
                if (window.innerWidth < 1024) {
                    toggleSidebar();
                }
            });
        }
    }

    /**
     * Determines the current page and initializes its specific logic.
     */
    initPage() {
        const pageId = document.body.dataset.page;
        if (pageId) {
            // Dynamically call the method to initialize the page
            const initMethodName = `init${pageId.charAt(0).toUpperCase() + pageId.slice(1)}Page`;
            if (typeof this[initMethodName] === 'function') {
                this[initMethodName]();
            }
        }
    }

    /**
     * Displays a notification toast.
     * @param {string} message - The message to display.
     * @param {string} [type='success'] - The type of notification ('success' or 'error').
     */
    showNotification(message, type = 'success') {
        const notification = document.getElementById('notification');
        const notificationMessage = document.getElementById('notification-message');
        if (!notification || !notificationMessage) return;

        clearTimeout(this.notificationTimer);
        notificationMessage.textContent = message;
        notification.classList.toggle('bg-green-500', type === 'success');
        notification.classList.toggle('bg-red-500', type !== 'success');
        notification.classList.remove('notification-hidden');
        notification.classList.add('notification-visible');
        this.notificationTimer = setTimeout(() => {
            notification.classList.add('notification-hidden');
            notification.classList.remove('notification-visible');
        }, 3000);
    }

    /**
     * Formats a number as currency.
     * @param {number} amount - The amount to format.
     * @returns {string} The formatted currency string.
     */
    formatCurrency(amount) {
        return `$${amount.toFixed(2)}`;
    }
}