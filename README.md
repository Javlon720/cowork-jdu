# SmartStock Lite

Kichik biznes inventar boshqaruv tizimi

## 📋 Loyiha haqida

SmartStock Lite — kichik do'kon va ombor egalari uchun mahsulotlarni qo'shish, tahrirlash, kirim/chiqimni kuzatish, kam qolgan mahsulotlar uchun ogohlantirish va CSV hisobot yaratish imkonini beruvchi tizim.

## ✨ Asosiy funksiyalar

- **Autentifikatsiya**: JWT asosida foydalanuvchi autentifikatsiyasi
- **Mahsulotlar boshqaruvi**: CRUD operatsiyalari (qo'shish, o'qish, yangilash, o'chirish)
- **Inventar boshqaruvi**: Kirim/chiqim operatsiyalari
- **Ogohlantirishlar**: Kam qolgan mahsulotlar uchun avtomatik ogohlantirish
- **Hisobotlar**: CSV formatida ma'lumotlarni eksport qilish
- **Dashboard**: Statistika va grafiklar
- **Admin panel**: Foydalanuvchilarni boshqarish (admin uchun)

## 🛠️ Texnologiyalar

### Frontend
- HTML5, CSS3, JavaScript
- Bootstrap 5
- Chart.js

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT (jsonwebtoken)
- bcryptjs

## 📦 O'rnatish

### Talablar
- Node.js (v14 yoki yuqori)
- PostgreSQL (v12 yoki yuqori)
- npm yoki yarn

### Qadamlar

1. **Loyihani klonlash yoki yuklab olish**
```bash
cd cowork-jdu
```

2. **Paketlarni o'rnatish**
```bash
npm install
```

3. **Ma'lumotlar bazasini sozlash**

**Variant A: Online Database (Tavsiya etiladi)**

Online database platformalardan birini tanlang:
- **Supabase** (Bepul): https://supabase.com
- **Railway** (Bepul): https://railway.app
- **Render** (Bepul): https://render.com
- **Neon** (Bepul): https://neon.tech

`.env.example` faylini `.env` ga nusxalang va connection string yoki parametrlarni to'ldiring:

```env
# Connection String (Tavsiya etiladi)
DATABASE_URL=postgresql://user:password@host:port/database
DB_SSL=true

# Yoki Individual Parameters
DB_HOST=your-database-host
DB_PORT=5432
DB_NAME=warego
DB_USER=your-username
DB_PASSWORD=your-password
DB_SSL=true

PORT=3000
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

**Variant B: Local Database**

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=warego
DB_USER=postgres
DB_PASSWORD=postgres
DB_SSL=false
JWT_SECRET=your-secret-key-change-in-production
NODE_ENV=development
```

**Batafsil qo'llanma**: `DATABASE_SETUP.md` faylini ko'ring

4. **Ma'lumotlar bazasini ishga tushirish**
```bash
npm run init-db
```

Bu buyruq quyidagilarni bajaradi:
- Jadvallarni yaratadi
- Default admin foydalanuvchisini yaratadi:
  - Username: `admin`
  - Password: `admin123`

5. **Serverni ishga tushirish**
```bash
npm start
```

Yoki development rejimida:
```bash
npm run dev
```

6. **Brauzerda ochish**
```
http://localhost:3000
```

## 🔐 Default foydalanuvchi

- **Username**: admin
- **Password**: admin123
- **Role**: admin

**Eslatma**: Ishlab chiqishdan keyin parolni o'zgartiring!

## 📱 Responsive dizayn

Tizim desktop va mobile qurilmalar uchun moslashgan:
- **Desktop (> 768px)**: Gorizontal layout, keng jadvallar
- **Mobile (≤ 768px)**: Vertical layout, scrollable jadvallar, touch-friendly tugmalar

## 📄 API Endpointlar

### Autentifikatsiya
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout

### Mahsulotlar
- `GET /api/products` - Barcha mahsulotlar
- `GET /api/products/:id` - Bitta mahsulot
- `POST /api/products` - Yangi mahsulot
- `PUT /api/products/:id` - Mahsulotni yangilash
- `DELETE /api/products/:id` - Mahsulotni o'chirish

### Inventar
- `POST /api/stock/in` - Kirim
- `POST /api/stock/out` - Chiqim
- `GET /api/stock/alerts` - Kam qolgan mahsulotlar
- `GET /api/stock/entries` - Kirim/chiqim tarixi

### Eksport
- `GET /api/export/csv?type=products` - Mahsulotlar CSV
- `GET /api/export/csv?type=stock` - Inventar tarixi CSV

### Admin (faqat admin uchun)
- `GET /api/admin/users` - Foydalanuvchilar ro'yxati
- `POST /api/admin/users` - Yangi foydalanuvchi

## 📁 Loyiha strukturası

```
smartstock-lite/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── StockEntry.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── stock.js
│   │   ├── export.js
│   │   └── admin.js
│   └── middleware/
│       └── auth.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── dashboard.js
│   │   ├── products.js
│   │   ├── stock.js
│   │   ├── reports.js
│   │   └── admin.js
│   ├── index.html
│   ├── dashboard.html
│   ├── products.html
│   ├── stock.html
│   ├── reports.html
│   └── admin.html
├── scripts/
│   └── init-db.js
├── docs/
│   ├── 企画書.md
│   ├── 設計書.md
│   ├── 作業スケジュール.md
│   ├── テスト仕様書.md
│   ├── 作業報告書.md
│   ├── 成果報告書.md
│   └── プレゼン資料.md
├── server.js
├── package.json
└── README.md
```

## 🎨 Dizayn

- **Fon rangi**: Oq
- **Aksent ranglar**: Yashil va ko'k
- **Font**: Open Sans
- **Animatsiyalar**: Hover va fade-in effektlari

## 🧪 Test

Testlar `docs/テスト仕様書.md` faylida batafsil yozilgan.

## 📚 Hujjatlar

Barcha hujjatlar `docs/` papkasida:
- 企画書.md - Loyiha rejasi
- 設計書.md - Dizayn hujjati
- 作業スケジュール.md - Ish jadvali
- テスト仕様書.md - Test spetsifikatsiyasi
- 作業報告書.md - Ish hisobotlari
- 成果報告書.md - Natijalar hisoboti
- プレゼン資料.md - Prezentatsiya materiallari

## 🤝 Yordam

Muammo yoki savol bo'lsa, issue yarating.

## 📝 Litsenziya

Bu loyiha test maqsadida yaratilgan.

## 👨‍💻 Muallif

SmartStock Lite Development Team
