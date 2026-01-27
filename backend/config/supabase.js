const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
    console.error('⚠️ Supabase credentials missing in .env');
    console.error('⚠️ Please create a .env file with SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
    module.exports = createClient('https://placeholder.supabase.co', 'placeholder');
} else {
    const supabase = createClient(supabaseUrl, supabaseKey);
    module.exports = supabase;
}
