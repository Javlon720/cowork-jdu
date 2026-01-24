// Authentication Functions

// Check if user is authenticated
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

    // Show/Hide Admin Nav
    const adminNav = document.getElementById('adminNav');
    if (adminNav) {
        if (user && user.role === 'admin') {
            adminNav.style.display = 'block';
        } else {
            adminNav.style.display = 'none';
        }
    }

    // Update Username Display
    const usernameDisplay = document.getElementById('usernameDisplay');
    if (usernameDisplay && user) {
        usernameDisplay.textContent = user.username;
    }

    return true;
}

// Login form handler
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
            const errorDiv = document.getElementById('loginError'); // Ensure this element exists in HTML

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
            authAPI.logout(); // Optional server call
            removeToken();
            removeCurrentUser();
            window.location.href = 'index.html';
        });
    }

    // Run auth check
    checkAuth();
});
