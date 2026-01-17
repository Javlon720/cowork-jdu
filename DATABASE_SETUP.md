# Ma'lumotlar Bazasini Sozlash - Online Database

## Online Database Variantlari

### 1. Supabase (Tavsiya etiladi - Bepul)

1. **Supabase hisob yarating**: https://supabase.com
2. **Yangi loyiha yarating**
3. **Database Settings** → **Connection string** ni oling
4. `.env` faylida quyidagilarni sozlang:

```env
DB_HOST=db.xxxxx.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=sizning-parolingiz
```

### 2. Railway.app (Bepul)

1. **Railway hisob yarating**: https://railway.app
2. **New Project** → **Provision PostgreSQL**
3. **Variables** dan connection ma'lumotlarini oling
4. `.env` faylida sozlang

### 3. Render.com (Bepul)

1. **Render hisob yarating**: https://render.com
2. **New** → **PostgreSQL**
3. Connection string ni oling
4. `.env` faylida sozlang

### 4. Neon.tech (Bepul)

1. **Neon hisob yarating**: https://neon.tech
2. **Create Project**
3. Connection string ni oling
4. `.env` faylida sozlang

## Connection String Format

Agar connection string berilsa (masalan: `postgresql://user:password@host:port/database`), uni parchalash:

```env
# Connection string: postgresql://postgres:password123@db.abc.supabase.co:5432/postgres

DB_HOST=db.abc.supabase.co
DB_PORT=5432
DB_NAME=postgres
DB_USER=postgres
DB_PASSWORD=password123
```

## .env Faylini Sozlash

Loyiha ildizida `.env` faylini yarating:

```env
PORT=3000
DB_HOST=your-database-host
DB_PORT=5432
DB_NAME=your-database-name
DB_USER=your-username
DB_PASSWORD=your-password
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

## Database ni Ishga Tushirish

1. **Paketlarni o'rnatish**:
```bash
npm install
```

2. **Database jadvallarini yaratish**:
```bash
npm run init-db
```

3. **Serverni ishga tushirish**:
```bash
npm start
```

## SSL Connection (Agar kerak bo'lsa)

Agar online database SSL talab qilsa, `backend/config/database.js` faylini yangilang:

```javascript
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false
});
```

Va `.env` fayliga qo'shing:
```env
DB_SSL=true
```

## Muammolarni Hal Qilish

### Xatolik: "Connection refused"
- Database host va port to'g'ri ekanligini tekshiring
- Firewall yoki VPN ni o'chirib ko'ring

### Xatolik: "Authentication failed"
- Username va password to'g'ri ekanligini tekshiring
- Database user permissions ni tekshiring

### Xatolik: "Database does not exist"
- Database nomini to'g'ri yozganingizni tekshiring
- Online platformda database yaratilganligini tekshiring

## Test Qilish

Database ulanganligini tekshirish:

```bash
node -e "require('./backend/config/database').query('SELECT NOW()').then(r => console.log('Connected!', r.rows[0])).catch(e => console.error('Error:', e.message))"
```
