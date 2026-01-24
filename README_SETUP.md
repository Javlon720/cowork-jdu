# SmartStock Lite - Auto-Completed

## Project Setup

1. **Environment Variables**:
   The `.env` file is configured for **Supabase**.
   Verify `SUPABASE_URL` and `SUPABASE_KEY` are correct.

2. **Database Initialization (CRITICAL)**:
   Because only an **Anon/Public Key** was provided, the application **cannot** create tables automatically.
   
   **ACTION REQUIRED:**
   - Go to your Supabase Dashboard: [https://supabase.com/dashboard/project/eogdmpfpzvdotjsrnbsd/sql](https://supabase.com/dashboard/project/eogdmpfpzvdotjsrnbsd/sql)
   - Open the **SQL Editor**.
   - Copy the content of `MANUAL_DB_SETUP.sql` from this project.
   - Run the SQL to create the `users`, `products`, and `stock_entries` tables.
   
   *After creating tables, you can run:*
   ```bash
   node scripts/seed-admin.js
   ```
   to create the default admin (`admin` / `admin123`).

3. **Running the App**:
   ```bash
   pnpm install
   pnpm dev
   ```

4. **Features**:
   - **Auth**: Working JWT login (`admin`/`admin123`).
   - **Admin Panel**: Visible only to admins.
   - **Stock**: In/Out operations with alerts.
   - **Export**: CSV export for products and stock.
