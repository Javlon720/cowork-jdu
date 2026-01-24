const express = require('express');
const router = express.Router();

router.get('/config', (req, res) => {
    res.json({
        supabaseUrl: process.env.SUPABASE_URL,
        supabaseKey: process.env.SUPABASE_KEY // Safe because it's the Anon key
    });
});

module.exports = router;
