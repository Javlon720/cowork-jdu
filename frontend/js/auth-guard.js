(function () {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const path = window.location.pathname;

    const isLoginPage = path.endsWith('index.html') || path === '/' || path.endsWith('/');

    if (!token && !isLoginPage) {
        window.location.href = 'index.html';
    }
    else if (token && isLoginPage) {
        window.location.href = 'dashboard.html';
    }

    if (path.endsWith('admin.html')) {
        let isAdmin = false;
        try {
            const user = JSON.parse(userStr);
            if (user && user.role === 'admin') {
                isAdmin = true;
            }
        } catch (e) {
            console.error('Auth Guard: Failed to parse user', e);
        }

        if (!isAdmin) {
            window.location.href = 'dashboard.html';
        }
    }
})();
