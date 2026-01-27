async function loadStockData() {
    try {
        const [products, entries] = await Promise.all([
            productsAPI.getAll(),
            stockAPI.getEntries()
        ]);

        updateProductSelects(products);
        renderEntries(entries);
    } catch (error) {
        console.error('Load stock data error:', error);
        showAlert(t('error'), 'danger');
    }
}

function updateProductSelects(products) {
    const inSelect = document.getElementById('inProduct');
    const outSelect = document.getElementById('outProduct');

    const options = `<option value="">${t('selectProduct')}</option>` +
        products.map(p => `<option value="${p.id}">${p.name} (${t('remaining')}: ${p.stock})</option>`).join('');

    if (inSelect) inSelect.innerHTML = options;
    if (outSelect) outSelect.innerHTML = options;
}

function renderEntries(entries) {
    const tbody = document.getElementById('entriesTableBody');
    if (!tbody) return;

    if (entries.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">${t('noHistory')}</td></tr>`;
        return;
    }

    tbody.innerHTML = entries.map(entry => {
        const typeBadge = entry.type === 'in'
            ? `<span class="badge bg-success">${t('stockIn')}</span>`
            : `<span class="badge bg-danger">${t('stockOut')}</span>`;

        const date = new Date(entry.date).toLocaleString();

        return `
            <tr>
                <td class="text-center-align fw-bold">${entry.id}</td>
                <td>${entry.product_name}</td>
                <td>${entry.category}</td>
                <td class="text-center-align fw-bold">${entry.quantity}</td>
                <td class="text-center-align">${typeBadge}</td>
                <td class="text-center-align small">${date}</td>
                <td>${entry.comment || '-'}</td>
            </tr>
        `;
    }).join('');
}

async function handleStockIn(e) {
    e.preventDefault();

    const productId = document.getElementById('inProduct').value;
    const quantity = document.getElementById('inQuantity').value;
    const comment = document.getElementById('inComment').value;

    if (!productId || !quantity) {
        showAlert(t('fillAllFields'), 'warning');
        return;
    }

    try {
        await stockAPI.in(productId, quantity, comment);
        showAlert(t('stockInSuccess'), 'success');
        document.getElementById('stockInForm').reset();
        loadStockData();
    } catch (error) {
        console.error('Stock in error:', error);
        showAlert(error.message || t('error'), 'danger');
    }
}

async function handleStockOut(e) {
    e.preventDefault();

    const productId = document.getElementById('outProduct').value;
    const quantity = document.getElementById('outQuantity').value;
    const comment = document.getElementById('outComment').value;

    if (!productId || !quantity) {
        showAlert(t('fillAllFields'), 'warning');
        return;
    }

    try {
        await stockAPI.out(productId, quantity, comment);
        showAlert(t('stockOutSuccess'), 'success');
        document.getElementById('stockOutForm').reset();
        loadStockData();
    } catch (error) {
        console.error('Stock out error:', error);
        showAlert(error.message || t('error'), 'danger');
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
        loadStockData();

        const stockInForm = document.getElementById('stockInForm');
        const stockOutForm = document.getElementById('stockOutForm');

        if (stockInForm) {
            stockInForm.addEventListener('submit', handleStockIn);
        }

        if (stockOutForm) {
            stockOutForm.addEventListener('submit', handleStockOut);
        }
    }
});

document.addEventListener('languageChanged', () => {
    loadStockData();
});
