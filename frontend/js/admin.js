// Admin Panel Functions

async function loadUsers() {
    try {
        const users = await adminAPI.getUsers();
        renderUsers(users);
    } catch (error) {
        console.error('Load users error:', error);
        if (error.message.includes('403')) {
            showAlert(t('error'), 'danger');
            window.location.href = 'dashboard.html';
        } else {
            showAlert(t('error'), 'danger');
        }
    }
}

function renderUsers(users) {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    if (users.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" class="text-center text-muted">${t('noUsers')}</td></tr>`;
        return;
    }

    tbody.innerHTML = users.map(user => {
        const roleBadge = user.role === 'admin'
            ? `<span class="badge bg-danger">${t('admin')}</span>`
            : `<span class="badge bg-primary">${t('users')}</span>`;

        const date = new Date(user.created_at).toLocaleDateString();

        return `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${roleBadge}</td>
                <td>${date}</td>
            </tr>
        `;
    }).join('');
}

function openUserModal() {
    const form = document.getElementById('userForm');
    form.reset();
}

async function saveUser() {
    const form = document.getElementById('userForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const data = {
        username: document.getElementById('userUsername').value,
        password: document.getElementById('userPassword').value,
        role: document.getElementById('userRole').value
    };

    try {
        await adminAPI.createUser(data);
        showAlert(t('userAdded'), 'success');
        const modal = bootstrap.Modal.getInstance(document.getElementById('userModal'));
        modal.hide();
        loadUsers();
    } catch (error) {
        console.error('Save user error:', error);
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
        const user = getCurrentUser();
        if (user && user.role === 'admin') {
            loadUsers();
        } else {
            window.location.href = 'dashboard.html';
        }
    }
});

// Reload on language change
document.addEventListener('languageChanged', () => {
    loadUsers();
});

// Realtime Updates
async function initRealtime() {
    try {
        // Fetch config
        const response = await fetch('/api/config');
        const config = await response.json();

        if (!config.supabaseUrl || !config.supabaseKey) {
            console.warn('Supabase config missing, skipping realtime');
            return;
        }

        const supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseKey);

        const channel = supabase
            .channel('table-db-changes')
            .on(
                'postgres_changes',
                {
                    event: '*',
                    schema: 'public',
                    table: 'users'
                },
                (payload) => {
                    console.log('Realtime change:', payload);
                    loadUsers(); // Simply reload the list on any change
                }
            )
            .subscribe((status) => {
                if (status === 'SUBSCRIBED') {
                    console.log('✅ Realtime Subscribed');
                }
            });

    } catch (error) {
        console.error('Realtime init error:', error);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (checkAuth()) {
        const user = getCurrentUser();
        if (user && user.role === 'admin') {
            loadUsers();
            initRealtime(); // Helper function to init realtime
        } else {
            window.location.href = 'dashboard.html';
        }
    }
});
