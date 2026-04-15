# Admin — הרצה מקומית

מערכת האדמין ממוקמת תחת המונוריפו של Mentalica:

- `client/admin` — אפליקציית Next.js (ממשק)
- `server/admin` — API (Express + Prisma)

## הרצת Backend

```bash
cd server/admin
npm install
npx prisma generate --schema prisma/schema.prisma
npm run dev
```

בדיקת תקינות:

- [http://localhost:4000/health](http://localhost:4000/health)  
  (או הפורט שמוגדר ב־`BACKEND_PORT` ב־`.env`)

## הרצת Frontend

```bash
cd client/admin
npm install
npm run dev
```

כתובת האפליקציה (ברירת מחדל Next): [http://localhost:3000](http://localhost:3000)

## משתני סביבה

- Backend: העתקי `server/admin/.env.example` ל־`server/admin/.env` וערכי לפי הצורך.
- Frontend: העתקי `client/admin/.env.example` ל־`client/admin/.env.local` וערכי לפי הצורך.

פרטים נוספים על ארכיטקטורה ו־API: [admin-architecture.md](./admin-architecture.md).
