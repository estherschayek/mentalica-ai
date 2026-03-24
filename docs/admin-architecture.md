# Admin — ארכיטקטורה (Frontend / Backend)

הפרדה בין שכבת UI ל־API:

- `client/admin` — אפליקציית Next.js (ממשק בלבד)
- `server/admin` — שרת Node.js (Express + Prisma + PostgreSQL)

## Frontend

- נתיב: `client/admin`
- הרצה:
  - `cd client/admin`
  - `npm install`
  - `npm run dev`
- סביבה:
  - `client/admin/.env.local`
  - `NEXT_PUBLIC_API_BASE_URL=http://localhost:4000` (או כתובת ה־API בפועל)

## Backend

- נתיב: `server/admin`
- הרצה:
  - `cd server/admin`
  - `npm install`
  - `npx prisma generate --schema prisma/schema.prisma`
  - `npm run dev`
- סביבה (`server/admin/.env`):
  - `DATABASE_URL=...`
  - `DATABASE_SSL_REJECT_UNAUTHORIZED=false` (לפי צורך)
  - `BACKEND_PORT=4000`
  - `FRONTEND_URL=http://localhost:3000`

## כיסוי API

ה־backend כולל (בין היתר):

- פרמטרי נתונים:
  - organizations, institutions, specializations, methodologies
  - genders, age-groups, node-types, distress-types, emotions, needs
- פריטי טקסט:
  - about, faq, starter, chat-disclaimer, group-disclaimer, group-rules
- פרופיל אדמין:
  - tree, targets, profiles, contexts, items

## הערות

- בתוך המונוריפו, האדמין רץ כשתי תיקיות נפרדות תחת `client/` ו־`server/` — לא כ־`admin/frontend` ו־`admin/backend`.
- הוראות הרצה קצרות: [admin-setup.md](./admin-setup.md).
