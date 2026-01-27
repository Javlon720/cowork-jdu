document.addEventListener('DOMContentLoaded', async () => {
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userDropdownMenu = document.getElementById('userDropdownMenu');
    const avatarUploadInput = document.getElementById('avatarUploadInput');
    const sidebarAvatarImg = document.getElementById('sidebarAvatarImg');

    try {
        const profile = await profileAPI.getProfile();
        if (profile) {
            if (sidebarAvatarImg && profile.avatar_url) {
                sidebarAvatarImg.src = profile.avatar_url;
            }
            const displayNames = document.querySelectorAll('#displayUserName');
            const displayRoles = document.querySelectorAll('#displayUserRole');
            displayNames.forEach(el => el.textContent = profile.full_name || profile.username);
            displayRoles.forEach(el => el.textContent = profile.role === 'admin' ? 'Administrator' : 'User');
        }
    } catch (err) {
        console.error('Failed to sync profile:', err);
    }

    if (userProfileBtn && userDropdownMenu) {
        const wrapper = userProfileBtn.closest('.user-profile-wrapper');

        userProfileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = userDropdownMenu.classList.toggle('show');
            if (wrapper) wrapper.classList.toggle('active', isOpen);
        });
    }

    if (avatarUploadInput && sidebarAvatarImg) {
        avatarUploadInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = async (event) => {
                    const base64Image = event.target.result;
                    try {
                        await profileAPI.updateAvatar(base64Image);
                        sidebarAvatarImg.src = base64Image;
                        localStorage.setItem('userAvatar', base64Image);
                    } catch (err) {
                        alert('Failed to update avatar: ' + err.message);
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    document.addEventListener('click', (e) => {
        if (userDropdownMenu && !userDropdownMenu.contains(e.target) && userProfileBtn && !userProfileBtn.contains(e.target)) {
            userDropdownMenu.classList.remove('show');
            if (userProfileBtn) {
                const wrapper = userProfileBtn.closest('.user-profile-wrapper');
                if (wrapper) wrapper.classList.remove('active');
            }
        }
    });
});

async function handleEditProfile() {
    const newName = prompt('Enter your full name:');
    if (newName) {
        try {
            await profileAPI.updateInfo(newName);
            const displayNames = document.querySelectorAll('#displayUserName');
            displayNames.forEach(el => el.textContent = newName);
            alert('Profile updated!');
        } catch (err) {
            alert('Update failed: ' + err.message);
        }
    }
}

async function handleChangeName() {
    await handleEditProfile();
}

async function handleChangePassword() {
    const currentPassword = prompt('Enter current password:');
    if (!currentPassword) return;

    const newPassword = prompt('Enter new password:');
    if (!newPassword) return;

    try {
        await profileAPI.updatePassword(currentPassword, newPassword);
        alert('Password changed successfully!');
    } catch (err) {
        alert('Password change failed: ' + err.message);
    }
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        removeToken();
        removeCurrentUser();
        window.location.href = '/';
    }
}
