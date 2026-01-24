const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
// Use SERVICE_ROLE_KEY for backend operations to bypass RLS
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('⚠️ Supabase credentials missing in .env');
    console.error('⚠️ Please create a .env file with SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
    // Create a dummy client to prevent crashes, but operations will fail gracefully
    module.exports = createClient('https://placeholder.supabase.co', 'placeholder-key');
} else {
    // Backend uses service role key to bypass RLS policies
    const supabase = createClient(supabaseUrl, supabaseKey);
    module.exports = supabase;
}
