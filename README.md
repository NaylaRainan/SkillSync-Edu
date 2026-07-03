# 🎓 SkillSync

Smart Study Partner Recommendation System

---

## Tech Stack

| Layer | Technology |
|--------|------------|
| Frontend | Vue 3, Vite, Vue Router 4 |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| ORM | Sequelize |
| Authentication | JWT + bcrypt |
| UI | Bootstrap 5 |
| Alert | SweetAlert2 |

---

## Modules

| Module | Description |
|---------|-------------|
| Authentication | Login, Register, JWT Authentication |
| Profile | Edit profile, university, major, semester |
| Assessment | Quiz untuk mengukur level skill |
| Learning Goal | Menentukan target pembelajaran |
| Availability | Menentukan jadwal belajar |
| Matchmaking | Rekomendasi partner berdasarkan compatibility |
| Partner Request | Mengirim & menerima permintaan partner (COMING SOON)  | 
| Workspace | Ruang kolaborasi partner belajar (COMING SOON) | 
| Notification | Notifikasi request dan partner (COMING SOON)
 | 
---

## Matchmaking Criteria

| Criteria | Weight |
|----------|-------:|
| Skill Compatibility | 40% |
| Learning Goal | 20% |
| Partner Mode | 15% |
| Availability | 15% |
| Context (University, Major, Semester) | 10% |

---

## Quick Start

### 1. Database Setup

Import database PostgreSQL kemudian jalankan schema atau migration.

```sql
CREATE DATABASE skillsync;
```

---

### 2. Backend

```bash
cd backend

npm install
```

Buat file **.env**

```env
PORT=5000

DB_HOST=aws-1-ap-northeast-2.pooler.supabase.com
DB_PORT=6543
DB_NAME=postgres
DB_USER=postgres.pnxfdgxlkwopyqijrhns
DB_PASSWORD=RainaN_130903
JWT_SECRET=skillsync_secret
```

Jalankan server

```bash
npm run dev
```

API berjalan di

```
http://localhost:5000
```

---

### 3. Frontend

```bash
cd frontend

npm install

npm run dev
```

Aplikasi berjalan di

```
http://localhost:5173
```

---

## Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| User | rain@gmail.com | 12345678 |
| User | michell@gmail.com | 12345678 |
| User | gita@gmail.com | 12345678 |

---

## Folder Structure

```
SkillSync
│
├── backend
│   ├── src
│   │   ├── config
│   │   ├── helpers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   └── validators
│   ├──app.js
│   ├──serve.js
│   └──package.json
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── assets
│   │   ├── components
│   │   ├── router
│   │   ├── stores
│   │   └── views
│   │
│   └── vite.config.js
│
└── README.md
```

---

## Compatibility Formula

```
Compatibility Score

=

Skill Score
+
Learning Goal Score
+
Partner Mode Score
+
Availability Score
+
Context Score
```

Maximum Score = **100**

---

## Authors

**Nayla Raina Nazhirah 411231018**
**Michell Grace Langi 411231203**
**Brigita Juniati Mendrofa 411231153**

Universitas Dian Nusantara

---

