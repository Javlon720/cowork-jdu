// Dashboard Functions

let stockChart = null;
let categoryChart = null;

async function loadDashboard() {
    try {
        const products = await productsAPI.getAll();
        const alerts = await stockAPI.getAlerts();
        
        // Update stats
        updateStats(products, alerts);
        
        // Update charts
        updateCharts(products);
        
        // Update alerts table
        updateAlertsTable(alerts);
    } catch (error) {
        console.error('Dashboard load error:', error);
        showAlert(t('error'), 'danger');
    }
}

function updateStats(products, alerts) {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const lowStock = alerts.length;
    const categories = new Set(products.map(p => p.category)).size;
    
    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('totalValue').textContent = formatCurrency(totalValue);
    document.getElementById('lowStock').textContent = lowStock;
    document.getElementById('totalCategories').textContent = categories;
}

function updateCharts(products) {
    // Stock Chart
    const ctx1 = document.getElementById('stockChart');
    if (ctx1) {
        const topProducts = products
            .sort((a, b) => b.stock - a.stock)
            .slice(0, 10);
        
        if (stockChart) {
            stockChart.destroy();
        }
        
        stockChart = new Chart(ctx1, {
            type: 'bar',
            data: {
                labels: topProducts.map(p => p.name),
                datasets: [{
                    label: t('stock'),
                    data: topProducts.map(p => p.stock),
                    backgroundColor: '#0d6efd',
                    borderColor: '#0a58ca',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Category Chart
    const ctx2 = document.getElementById('categoryChart');
    if (ctx2) {
        const categoryCounts = {};
        products.forEach(p => {
            categoryCounts[p.category] = (categoryCounts[p.category] || 0) + 1;
        });
        
        if (categoryChart) {
            categoryChart.destroy();
        }
        
        categoryChart = new Chart(ctx2, {
            type: 'doughnut',
            data: {
                labels: Object.keys(categoryCounts),
                datasets: [{
                    data: Object.values(categoryCounts),
                    backgroundColor: [
                        '#0d6efd',
                        '#198754',
                        '#ffc107',
                        '#dc3545',
                        '#6f42c1',
                        '#fd7e14'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
    }
}

function updateAlertsTable(alerts) {
    const tbody = document.getElementById('alertsTableBody');
    if (!tbody) return;
    
    if (alerts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">${t('noLowStock')}</td></tr>`;
        return;
    }
    
    tbody.innerHTML = alerts.map(alert => {
        const status = alert.stock === 0 ? 'danger' : 'warning';
        const statusText = alert.stock === 0 ? t('outOfStock') : t('low');
        
        return `
            <tr>
                <td>${alert.name}</td>
                <td>${alert.category}</td>
                <td><span class="badge bg-${status}">${alert.stock}</span></td>
                <td>${alert.min_limit}</td>
                <td><span class="badge bg-${status}">${statusText}</span></td>
            </tr>
        `;
    }).join('');
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('uz-UZ', {
        style: 'currency',
        currency: 'UZS',
        minimumFractionDigits: 0
    }).format(amount);
}

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Load dashboard on page load
document.addEventListener('DOMContentLoaded', () => {
    if (checkAuth()) {
        loadDashboard();
    }
});

// Reload on language change
document.addEventListener('languageChanged', () => {
    loadDashboard();
});
