// Theme Switcher - Dark Mode / Light Mode with Toggle Switch

let currentTheme = localStorage.getItem('theme') || 'light';

function setTheme(theme) {
    currentTheme = theme;
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeSwitch();
}

function toggleTheme() {
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

function updateThemeSwitch() {
    const themeSwitch = document.getElementById('theme-toggle');
    const themeLabel = document.getElementById('theme-label');

    if (themeSwitch) {
        themeSwitch.checked = currentTheme === 'dark';
        // Prevent infinite loop if this function is called by the change event
    }

    if (themeLabel) {
        themeLabel.textContent = currentTheme === 'dark' ? 'Dark' : 'Light';
    }
    updateLogo();
}

function updateLogo() {
    const logoImgs = document.querySelectorAll('.warego-icon img');
    logoImgs.forEach(img => {
        if (currentTheme === 'dark') {
            img.src = 'img/logo-white.svg';
        } else {
            img.src = 'img/logo.svg';
        }
    });
}

// Apply theme immediately to prevent flash
document.documentElement.setAttribute('data-theme', currentTheme);

// Initialize theme UI on page load
document.addEventListener('DOMContentLoaded', () => {
    // Re-apply to be sure
    setTheme(currentTheme);

    // Add event listener to toggle switch
    const themeSwitch = document.getElementById('theme-toggle');
    if (themeSwitch) {
        // Remove existing listeners to be safe (though difficult in vanilla JS without reference)
        // Just adding a new one is fine as long as we don't bind multiple times via other means.
        themeSwitch.addEventListener('change', function () {
            toggleTheme();
        });
    }
});
