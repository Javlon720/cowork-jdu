const API_BASE = '/api';

function getToken() {
    return localStorage.getItem('token');
}

function setToken(token) {
    localStorage.setItem('token', token);
}

function removeToken() {
    localStorage.removeItem('token');
}

function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('user', JSON.stringify(user));
}

function removeCurrentUser() {
    localStorage.removeItem('user');
}

async function apiRequest(endpoint, options = {}) {
    const token = getToken();
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers
        });

        if (response.status === 401) {
            removeToken();
            removeCurrentUser();
            window.location.href = '/';
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

const authAPI = {
    login: async (username, password) => {
        return await apiRequest('/auth/login', {
            method: 'POST',
            body: JSON.stringify({ username, password })
        });
    },
    logout: async () => {
        return await apiRequest('/auth/logout', {
            method: 'POST'
        });
    }
};

const productsAPI = {
    getAll: async () => {
        return await apiRequest('/products');
    },
    getById: async (id) => {
        return await apiRequest(`/products/${id}`);
    },
    create: async (data) => {
        return await apiRequest('/products', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    update: async (id, data) => {
        return await apiRequest(`/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    delete: async (id) => {
        return await apiRequest(`/products/${id}`, {
            method: 'DELETE'
        });
    }
};

const stockAPI = {
    in: async (productId, quantity, comment) => {
        return await apiRequest('/stock/in', {
            method: 'POST',
            body: JSON.stringify({ product_id: productId, quantity, comment })
        });
    },
    out: async (productId, quantity, comment) => {
        return await apiRequest('/stock/out', {
            method: 'POST',
            body: JSON.stringify({ product_id: productId, quantity, comment })
        });
    },
    getAlerts: async () => {
        return await apiRequest('/stock/alerts');
    },
    getEntries: async () => {
        return await apiRequest('/stock/entries');
    }
};

const exportAPI = {
    csv: async (type) => {
        const response = await fetch(`${API_BASE}/export/csv?type=${type}`, {
            headers: {
                'Authorization': `Bearer ${getToken()}`
            }
        });

        if (response.status === 401) {
            removeToken();
            removeCurrentUser();
            window.location.href = '/';
            return;
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${type === 'products' ? 'products' : 'stock_entries'}.csv`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
    }
};

const adminAPI = {
    getUsers: async () => {
        return await apiRequest('/admin/users');
    },
    createUser: async (data) => {
        return await apiRequest('/admin/users', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
};

const profileAPI = {
    getProfile: async () => {
        return await apiRequest('/profile');
    },
    updateInfo: async (full_name) => {
        return await apiRequest('/profile/info', {
            method: 'PUT',
            body: JSON.stringify({ full_name })
        });
    },
    updatePassword: async (currentPassword, newPassword) => {
        return await apiRequest('/profile/password', {
            method: 'PUT',
            body: JSON.stringify({ currentPassword, newPassword })
        });
    },
    updateAvatar: async (avatar_url) => {
        return await apiRequest('/profile/avatar', {
            method: 'PUT',
            body: JSON.stringify({ avatar_url })
        });
    }
};
