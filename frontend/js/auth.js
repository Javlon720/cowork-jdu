// Authentication Functions (auth disabled on frontend)

// For now we consider user always authenticated and allow direct access.
function checkAuth() {
    // Always show admin nav when present (since backend treats everyone as admin)
    const adminNav = document.getElementById('adminNav');
    if (adminNav) {
        adminNav.style.display = 'block';
    }
    return true;
}

// Login form handler (kept for future use, but not required now)
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    
    // If login form exists, just send user to dashboard without real auth
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.href = 'dashboard.html';
        });
    }
    
    // No redirect checks; all pages are accessible
    checkAuth();
});
