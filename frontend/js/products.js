let products = [];
let categories = [];

async function loadProducts() {
    try {
        products = await productsAPI.getAll();
        categories = [...new Set(products.map(p => p.category))];

        updateCategoryFilter();
        renderProducts(products);
    } catch (error) {
        console.error('Load products error:', error);
        showAlert(t('error'), 'danger');
    }
}

function updateCategoryFilter() {
    const filter = document.getElementById('categoryFilter');
    if (!filter) return;

    const currentValue = filter.value;
    filter.innerHTML = `<option value="">${t('allCategories')}</option>` +
        categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');

    if (currentValue) {
        filter.value = currentValue;
    }
}

function renderProducts(productsToRender) {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    if (productsToRender.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" class="text-center text-muted">${t('noProducts')}</td></tr>`;
        return;
    }

    tbody.innerHTML = productsToRender.map(product => {
        const stockStatus = product.stock <= product.min_limit
            ? (product.stock === 0 ? `<span class="badge bg-danger">${t('outOfStock')}</span>` : `<span class="badge bg-warning">${t('low')}</span>`)
            : `<span class="badge bg-success">${t('good')}</span>`;

        return `
            <tr>
                <td class="text-center-align fw-bold">${product.id}</td>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td class="text-center-align">${formatCurrency(product.price)}</td>
                <td class="text-center-align fw-bold">${product.stock}</td>
                <td class="text-center-align">${product.min_limit}</td>
                <td class="text-center-align">${stockStatus}</td>
                <td>
                    <div class="btn-action-group">
                        <button class="btn btn-primary btn-action" onclick="editProduct(${product.id})">${t('edit')}</button>
                        <button class="btn btn-danger btn-action" onclick="deleteProduct(${product.id})">${t('delete')}</button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

function openProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const form = document.getElementById('productForm');
    const title = document.getElementById('productModalTitle');

    form.reset();
    document.getElementById('productId').value = '';

    if (productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            title.textContent = t('edit') + ' ' + t('product');
            document.getElementById('productId').value = product.id;
            document.getElementById('productName').value = product.name;
            document.getElementById('productCategory').value = product.category;
            document.getElementById('productPrice').value = product.price;
            document.getElementById('productStock').value = product.stock;
            document.getElementById('productMinLimit').value = product.min_limit;
        }
    } else {
        title.textContent = t('newProduct');
    }
}

async function saveProduct() {
    const form = document.getElementById('productForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const productId = document.getElementById('productId').value;
    const data = {
        name: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value || 'Uncategorized',
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        min_limit: parseInt(document.getElementById('productMinLimit').value) || 0
    };

    try {
        if (productId) {
            await productsAPI.update(productId, data);
            showAlert(t('productUpdated'), 'success');
        } else {
            await productsAPI.create(data);
            showAlert(t('productAdded'), 'success');
        }

        const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
        modal.hide();
        loadProducts();
    } catch (error) {
        console.error('Save product error:', error);
        showAlert(error.message || t('error'), 'danger');
    }
}

async function editProduct(id) {
    openProductModal(id);
    const modal = new bootstrap.Modal(document.getElementById('productModal'));
    modal.show();
}

async function deleteProduct(id) {
    if (!confirm(t('confirmDelete'))) {
        return;
    }

    try {
        await productsAPI.delete(id);
        showAlert(t('productDeleted'), 'success');
        loadProducts();
    } catch (error) {
        console.error('Delete product error:', error);
        showAlert(error.message || t('error'), 'danger');
    }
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
        loadProducts();

        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');

        if (searchInput) {
            searchInput.addEventListener('input', filterProducts);
        }

        if (categoryFilter) {
            categoryFilter.addEventListener('change', filterProducts);
        }
    }
});

document.addEventListener('languageChanged', () => {
    loadProducts();
});

function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;

    let filtered = products;

    if (searchTerm) {
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(searchTerm) ||
            p.category.toLowerCase().includes(searchTerm)
        );
    }

    if (categoryFilter) {
        filtered = filtered.filter(p => p.category === categoryFilter);
    }

    renderProducts(filtered);
}
