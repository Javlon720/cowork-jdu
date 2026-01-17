# Online Database bilan Tezkor Ulash

## 1-qadam: .env Faylini Yaratish

Loyiha ildizida (package.json yonida) `.env` faylini yarating.

## 2-qadam: Online Database Ma'lumotlarini Qo'yish

### Agar Connection String bo'lsa (Tavsiya etiladi):

Online database platformadan connection string ni oling va `.env` fayliga quyidagicha yozing:

```env
DATABASE_URL=postgresql://user:password@host:port/database
DB_SSL=true
PORT=3000
JWT_SECRET=warego-secret-key-2024
NODE_ENV=development
```

**Misol (Supabase):**
```env
DATABASE_URL=postgresql://postgres.abcdefghijklmnop:your-password@aws-0-us-east-1.pooler.supabase.com:6543/postgres
DB_SSL=true
PORT=3000
JWT_SECRET=warego-secret-key-2024
NODE_ENV=development
```

### Agar Individual Parameters bo'lsa:

```env
DB_HOST=your-database-host.com
DB_PORT=5432
DB_NAME=warego
DB_USER=postgres
DB_PASSWORD=your-password
DB_SSL=true
PORT=3000
JWT_SECRET=warego-secret-key-2024
NODE_ENV=development
```

## 3-qadam: Database ni Ishga Tushirish

Terminalda quyidagi buyruqlarni bajaring:

```bash
# 1. Paketlarni o'rnatish (agar hali o'rnatilmagan bo'lsa)
npm install

# 2. Database jadvallarini yaratish
npm run init-db

# 3. Serverni ishga tushirish
npm start
```

## 4-qadam: Tekshirish

Agar hamma narsa to'g'ri bo'lsa, terminalda quyidagilarni ko'rasiz:

```
✅ Database connected successfully!
📊 Database: postgres (yoki sizning database nomingiz)
Server running on http://localhost:3000
```

## Muammo bo'lsa?

1. **Connection refused** - Database host va port to'g'ri ekanligini tekshiring
2. **Authentication failed** - Username va password to'g'ri ekanligini tekshiring
3. **SSL error** - `DB_SSL=true` qo'shing
4. **Database does not exist** - Database nomini to'g'ri yozganingizni tekshiring

## Online Database Platformalardan Connection String Olish

### Supabase:
1. Supabase.com → Project → Settings → Database
2. **Connection string** → **URI** ni ko'chirib oling
3. `.env` fayliga `DATABASE_URL=...` sifatida qo'ying

### Railway:
1. Railway.app → Project → PostgreSQL → Variables
2. `DATABASE_URL` ni ko'chirib oling
3. `.env` fayliga qo'ying

### Render:
1. Render.com → Dashboard → PostgreSQL → Internal Database URL
2. Connection string ni ko'chirib oling
3. `.env` fayliga qo'ying

### Neon:
1. Neon.tech → Project → Connection Details
2. Connection string ni ko'chirib oling
3. `.env` fayliga qo'ying

## Test Qilish

Database ulanganligini tekshirish:

```bash
node -e "require('./backend/config/database').query('SELECT NOW()').then(r => console.log('✅ Connected!', r.rows[0])).catch(e => console.error('❌ Error:', e.message))"
```
