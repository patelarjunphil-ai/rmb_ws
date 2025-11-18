/**
 * Initializes the dashboard page functionality.
 * @param {App} app - The main application instance.
 */
export function initDashboardPage(app) {
    const dashboardProductCount = document.getElementById('dashboard-product-count');
    const dashboardActiveCount = document.getElementById('dashboard-active-count');
    const dashboardUserCount = document.getElementById('dashboard-user-count');
    const dashboardSalesTotal = document.getElementById('dashboard-sales-total');

    /**
     * Updates the statistics on the dashboard.
     */
    function updateDashboardStats() {
        try {
            // In a real application, you would fetch this data from a server.
            // For this example, we'll use the data from the app instance.
            const totalProducts = app.products.length;
            const activeProducts = app.products.filter(p => p.status === 'Active').length;
            const totalUsers = app.users.length;
            const totalSales = app.allTimeSales.reduce((sum, sale) => sum + sale.total, 0);

            if (dashboardProductCount) dashboardProductCount.textContent = totalProducts;
            if (dashboardActiveCount) dashboardActiveCount.textContent = activeProducts;
            if (dashboardUserCount) dashboardUserCount.textContent = totalUsers;
            if (dashboardSalesTotal) dashboardSalesTotal.textContent = app.formatCurrency(totalSales);
        } catch (error) {
            console.error('Error updating dashboard stats:', error);
        }
    }

    // Initial load
    updateDashboardStats();
}
