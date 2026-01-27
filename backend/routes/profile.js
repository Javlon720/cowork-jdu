const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticateToken } = require('../middleware/auth');

router.get('/', authenticateToken, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ error: 'User not found' });

        res.json({
            id: user.id,
            username: user.username,
            full_name: user.full_name,
            avatar_url: user.avatar_url,
            role: user.role
        });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});

router.put('/info', authenticateToken, async (req, res) => {
    try {
        const { full_name } = req.body;
        const updatedUser = await User.updateProfile(req.user.id, { full_name });
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

router.put('/password', authenticateToken, async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user.id);

        const isValid = await User.verifyPassword(currentPassword, user.password);
        if (!isValid) return res.status(401).json({ error: 'Invalid current password' });

        await User.updatePassword(req.user.id, newPassword);
        res.json({ message: 'Password updated successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to update password' });
    }
});

router.put('/avatar', authenticateToken, async (req, res) => {
    try {
        const { avatar_url } = req.body;
        const updatedUser = await User.updateProfile(req.user.id, { avatar_url });
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update avatar' });
    }
});

module.exports = router;
