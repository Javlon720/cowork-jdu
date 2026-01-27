const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({
        supabaseUrl: process.env.SUPABASE_URL,
        supabaseKey: process.env.SUPABASE_KEY
    });
});

module.exports = router;
