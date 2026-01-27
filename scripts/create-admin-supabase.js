require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');
const crypto = require('crypto');

const supabaseUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
    console.error('\n❌ Error: Missing SUPABASE_SERVICE_ROLE_KEY in .env');
    console.error('   This script requires the Service Role Key to bypass RLS and manage Auth.');
    console.error('   Please add it to your .env file:');
    console.error('   SUPABASE_SERVICE_ROLE_KEY=eyJh...\n');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

async function createAdminUser() {
    const email = 'admin@example.com';
    const password = process.argv[2] || 'admin123';

    console.log(`\n🚀 Starting Admin User Creation...`);
    console.log(`   Target: ${email}`);

    try {

        console.log('🔹 Creating Auth User...');

        const { data: existingUser } = await supabase.auth.admin.listUsers();
        let userId;

        const existing = existingUser.users.find(u => u.email === email);

        if (existing) {
            console.log('   User already exists in Auth. Using existing ID.');
            userId = existing.id;

            await supabase.auth.admin.updateUserById(userId, { password: password });
            console.log('   Password updated.');
        } else {
            const { data, error } = await supabase.auth.admin.createUser({
                email,
                password,
                email_confirm: true,
                user_metadata: { role: 'admin' }
            });

            if (error) throw error;
            userId = data.user.id;
            console.log(`   ✅ User created in Auth! ID: ${userId}`);
        }

        console.log('🔹 Inserting into public.users table...');

        const bcrypt = require('bcryptjs');
        const hashedPassword = await bcrypt.hash(password, 10);

        const { error: insertError } = await supabase
            .from('users')
            .upsert({
                username: 'admin',
                password: hashedPassword,
                role: 'admin'

            }, { onConflict: 'username' });

        if (insertError) throw insertError;
        console.log('   ✅ Admin record inserted/updated in public.users');

    } catch (err) {
        console.error('❌ Failed:', err.message);
        process.exit(1);
    }
}

createAdminUser();
