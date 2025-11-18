import { App } from './app.js';
import { initDashboardPage } from './pages/dashboard.js';
import { initProductsPage } from './pages/products.js';
import { initUsersPage } from './pages/users.js';
import { initStocksPage } from './pages/stocks.js';
import { initPosPage } from './pages/pos.js';
import { initProfilePage } from './pages/profile.js';
import { initSettingsPage } from './pages/settings.js';

// Add page initialization methods to the App class prototype
App.prototype.initDashboardPage = function() { initDashboardPage(this); };
App.prototype.initProductsPage = function() { initProductsPage(this); };
App.prototype.initUsersPage = function() { initUsersPage(this); };
App.prototype.initStocksPage = function() { initStocksPage(this); };
App.prototype.initPosPage = function() { initPosPage(this); };
App.prototype.initProfilePage = function() { initProfilePage(this); };
App.prototype.initSettingsPage = function() { initSettingsPage(this); };

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    new App();
});
