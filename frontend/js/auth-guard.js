// Immediate Auth Check to prevent Flash of Unauthenticated Content
(function () {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const path = window.location.pathname;

    // Normalize path (handle / vs /index.html)
    const isLoginPage = path.endsWith('index.html') || path === '/' || path.endsWith('/');

    if (!token && !isLoginPage) {
        // Not authenticated, trying to access protected page
        window.location.href = 'index.html';
    }
    else if (token && isLoginPage) {
        // Authenticated, trying to access login page
        window.location.href = 'dashboard.html';
    }

    // Admin Check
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
