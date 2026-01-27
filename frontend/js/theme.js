let currentTheme = localStorage.getItem('theme') || 'dark';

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
    updateLogo();
}

function updateLogo() {
    const logoImgs = document.querySelectorAll('.warego-icon img');
    logoImgs.forEach(img => {
        if (currentTheme === 'light') {
            img.src = 'img/logo.svg';
        } else {
            img.src = 'img/logo.svg';
        }
    });
}

document.documentElement.setAttribute('data-theme', currentTheme);

document.addEventListener('DOMContentLoaded', () => {
    setTheme(currentTheme);

    const themeSwitch = document.getElementById('theme-toggle');
    if (themeSwitch) {
        themeSwitch.addEventListener('change', function () {
            toggleTheme();
        });
    }
});
