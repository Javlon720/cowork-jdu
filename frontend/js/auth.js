function checkAuth() {
    const token = getToken();
    const user = getCurrentUser();
    const path = window.location.pathname;
    const isLoginPage = path.endsWith('index.html') || path === '/' || path.endsWith('/');

    if (!token && !isLoginPage) {
        window.location.href = 'index.html';
        return false;
    }

    if (token && isLoginPage) {
        window.location.href = 'dashboard.html';
        return false;
    }

    const adminNav = document.getElementById('adminNav');
    const adminNavMobile = document.getElementById('adminNavMobile');
    if (adminNav || adminNavMobile) {
        const display = (user && user.role === 'admin') ? 'block' : 'none';
        if (adminNav) adminNav.style.display = display;
        if (adminNavMobile) adminNavMobile.style.display = display;
    }

    const usernameDisplay = document.getElementById('usernameDisplay');
    if (usernameDisplay && user) {
        usernameDisplay.textContent = user.username;
    }

    return true;
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const username = usernameInput.value;
            const password = passwordInput.value;
            const errorDiv = document.getElementById('loginError');

            try {
                const data = await authAPI.login(username, password);
                setToken(data.token);
                setCurrentUser(data.user);
                window.location.href = 'dashboard.html';
            } catch (error) {
                console.error('Login failed:', error);
                if (errorDiv) {
                    errorDiv.textContent = error.message || 'Login failed';
                    errorDiv.style.display = 'block';
                } else {
                    alert('Login failed: ' + (error.message || 'Invalid credentials'));
                }
            }
        });
    }

    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authAPI.logout();
            removeToken();
            removeCurrentUser();
            window.location.href = 'index.html';
        });
    }

    checkAuth();
});
