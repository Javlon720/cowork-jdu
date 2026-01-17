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
    }
    
    if (themeLabel) {
        themeLabel.textContent = currentTheme === 'dark' ? 'Dark' : 'Light';
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', () => {
    setTheme(currentTheme);
    
    // Add event listener to toggle switch
    const themeSwitch = document.getElementById('theme-toggle');
    if (themeSwitch) {
        themeSwitch.addEventListener('change', function() {
            toggleTheme();
        });
    }
});
