// Reports Functions

async function loadReports() {
    try {
        const products = await productsAPI.getAll();
        const alerts = await stockAPI.getAlerts();
        
        updateStats(products, alerts);
    } catch (error) {
        console.error('Load reports error:', error);
        showAlert(t('error'), 'danger');
    }
}

function updateStats(products, alerts) {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.price * p.stock), 0);
    const lowStock = alerts.length;
    
    document.getElementById('statTotalProducts').textContent = totalProducts;
    document.getElementById('statTotalValue').textContent = formatCurrency(totalValue);
    document.getElementById('statLowStock').textContent = lowStock;
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('uz-UZ', {
        style: 'currency',
        currency: 'UZS',
        minimumFractionDigits: 0
    }).format(amount);
}

async function exportCSV(type) {
    try {
        await exportAPI.csv(type);
        showAlert(type === 'products' ? t('productsExported') : t('stockExported'), 'success');
    } catch (error) {
        console.error('Export error:', error);
        showAlert(t('error'), 'danger');
    }
}

function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '9999';
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

document.addEventListener('DOMContentLoaded', () => {
    if (checkAuth()) {
        loadReports();
    }
});
