# מרכז הודעות (Notification Hub)

תיעוד ארכיטקטוני ומדריך אינטגרציה לשירות הודעות מרכזי במערכת Mentalica. המטרה: **מקור אחד** ליצירת, שליחה ומעקב אחרי הודעות — לכל סוגי המשתמשים (מטפלים, מטופלים, מנהלים) ולכל שירותי הבק־אנד, בלי לשכפל לוגיקה של דוא"ל, WhatsApp, Push וכו' בכל שירות בנפרד.

---

## למה צריך את זה?

| בלי מרכז הודעות | עם מרכז הודעות |
|------------------|-----------------|
| כל שירות מטמיע ספק שונה (מייל, WA, FCM) | תבניות וערוצים מנוהלים במקום אחד |
| קשה לתת למשתמש היסטוריה אחידה של "מה קיבלתי" | אפשר להציג תיבת התראות / היסטוריה ממסד נתונים מרכזי |
| שינוי בתוכן הודעה דורש נגיעה בכמה ריפואים | עדכון תבניות במקום אחד |
| עלולות לצאת הודעות כפולות או לא עקביות | אפשר idempotency, מדיניות שליחה והעדפות משתמש |

---

## עקרונות עיצוב

1. **שירות ייעודי** — API ו־workers שמטפלים בהפקה ובמשלוח; לא "פינת קוד" בתוך `user` או `therapist`.
2. **ספריית לקוח (SDK) פנימית** — אותו חוזה (חתימת פונקציה, טיפוסים) בכל השירותים, כדי למנוע העתקה של קריאות HTTP.
3. **הפרדה בין "אירוע עסקי" לבין "תוכן ההודעה"** — השירותים המחוברים יודעים *מה קרה*; שירות ההודעות (או שכבת תבניות) יודעת *איך לנסח ולאן לשלוח*.
4. **אבטחה בין־שירותית** — רק שירותים מורשים יכולים לייצר הודעות; לא חשיפה ציבורית של API פנימי בלי Gateway מתאים.

---

## מבנה קבצים מוצע — מותאם ל־`server/user`

שירות `user` בנוי על **TypeScript + Express + Prisma**, עם `src/server.ts`, `src/config.ts`, `src/routes/`, `src/services/`, `src/lib/`. מומלץ ליישם את מרכז ההודעות באותו סגנון, בתיקייה למשל `server/notification` (או `server/notification-hub`), כדי שכולם ירגישו אותו דפוס עבודה.

### עץ תיקיות מומלץ

```text
server/notification/
├── package.json                 # כמו user: dev עם tsx, build עם prisma generate && tsc
├── tsconfig.json
├── Dockerfile                   # עדכון לפי אותו דפוס כמו server/user/Dockerfile
├── .env.example                 # PORT, DATABASE_URL, INTERNAL_SERVICE_TOKEN, ...
├── prisma/
│   ├── schema.prisma
│   └── migrations/
└── src/
    ├── server.ts                # express(), cors, json, health, רישום routes
    ├── config.ts                # משתני סביבה (כמו user/src/config.ts)
    ├── lib/
    │   └── prisma.ts            # PrismaClient יחיד (כמו user/src/lib/prisma.ts)
    ├── middleware/
    │   └── service-auth.ts      # אימות Bearer לבקשות /internal/*
    ├── routes/
    │   ├── internal/
    │   │   └── notifications.routes.ts   # POST /internal/v1/notifications וכו'
    │   └── health.routes.ts      # אופציונלי; אפשר גם להשאיר כמו user על גבי server.ts
    ├── services/
    │   ├── notification.service.ts       # יצירת רשומה, מיפוי תבנית, orchestration
    │   └── channels/
    │       ├── email.adapter.ts          # שליחה בפועל (nodemailer / ספק)
    │       ├── in-app.adapter.ts        # רק DB / התראה בתוך האפליקציה
    │       └── whatsapp.adapter.ts      # בעתיד — קריאה ל־WA API
    ├── validation/
    │   └── create-notification.schema.ts # גוף הבקשה / zod או ולידציה ידנית
    └── templates/                        # אופציונלי — תבניות טקסט / HTML
        └── therapist-welcome.ts
```

### התאמה ל־`server/therapist`

שירות `therapist` כתוב ב־**JavaScript** עם `controllers` + `routes`. **אין צורך** להעתיק את המבנה הזה לתוך מרכז ההודעות אם בוחרים ב־TypeScript כמו `user`. ההתאמה היא מהצד של **הצרכן**:

- מתוך `therapist` עושים `fetch` / `axios` ל־`NOTIFICATION_SERVICE_URL` עם כותרת `Authorization: Bearer …` אחרי לוגיקה עסקית מוצלחת.
- אם תרצו עקביות מלאה בתוך `therapist`, אפשר להוסיף `server/therapist/src/lib/notification-client.js` שעוטף את אותה קריאה HTTP.

### ספריית לקוח משותפת (SDK)

במונורפו הנוכחי אין תיקיית `packages/`. אפשרויות מעשיות:

1. **קובץ עוטף** בתוך `server/notification/sdk/publish.ts` (או `client/index.ts`) שמייצא פונקציה `publishNotification`; שירותים אחרים מייבאים דרך נתיב יחסי או דרך `file:` ב־`package.json` כשתגדירו npm workspaces.
2. **העתקה קלה** ל־`server/user/src/lib/notification-client.ts` ו־`server/therapist/src/lib/notification-client.js` בשלב ראשון — ואיחוד מאוחר יותר.

---

## ארכיטקטורה — תמונה כללית

```mermaid
flowchart LR
  subgraph services [שירותי דומיין]
    U[user]
    T[therapist]
    W[WhatsApp / אחרים]
  end

  subgraph hub [מרכז הודעות]
    API[HTTP API פנימי]
    Q[(תור אופציונלי)]
    WORK[Workers שליחה]
    DB[(מסד נתונים)]
    ADAPTER[מתאמי ערוצים]
  end

  SDK[ספריית לקוח]

  services --> SDK
  SDK --> API
  API --> DB
  API --> Q
  Q --> WORK
  WORK --> ADAPTER
  ADAPTER --> MAIL[דוא״ל]
  ADAPTER --> PUSH[Push]
  ADAPTER --> WA[WhatsApp]
```

---

## רכיבי המערכת

### 1. שירות ההודעות (Back-end)

- **API פנימי**: יצירת הודעה, שליפת היסטוריה למשתמש (לאפליקציות / פאנל מנהל), עדכון העדפות (אופציונלי).
- **אחסון**: רשומות `Notification` (מזהים, נמען, ערוץ, סטטוס, תוכן או הפניה לתבנית, חותמת זמן).
- **מתאמי ערוצים**: לוגיקה שמדברת עם ספקי חוץ (SendGrid, FCM, WhatsApp Business API וכו') — מבודדים כדי להחליף ספק בקלות.
- **תור / worker (מומלץ כשהשליחה כבדה)**: הרחקת שליחה מסינכרון של בקשת ה־API של שירות הדומיין; retries ו־dead-letter.

### 2. ספריית לקוח (SDK)

חבילה פנימית (למשל במונו־רפו או בחבילת npm פרטית) שמספקת:

- קונפיגורציה: כתובת בסיס, טוקן שירות, timeout.
- פונקציות ברורות, למשל: `notify.publish({ type, recipientUserId, payload })` או `notify.enqueueEmail(...)`.

כך כל שירות Node (או שפה אחרת — wrapper מתאים) משתמש באותו חוזה.

### 3. ממשק למשתמש / מנהל

- **In-app**: רשימת התראות, סימון כנקרא — נגזר ממסד הנתונים של המרכז (או מ־BFF שמאגיר).
- **מנהל**: לפי הצורך — תצוגת דוחות שליחה, תבניות, feature flags לערוצים.

---

## דרכי אינטגרציה משירות קיים

### א. קריאה סינכרונית (מתאים לשלב ראשון)

לאחר פעולה עסקית מוצלחת, השירות קורא ל־API פנימי של מרכז ההודעות.

**יתרונות:** פשוט, ברור, קל לדבג.  
**חסרונות:** תלות בזמינות המרכז בזמן הבקשה; כדאי timeout קצר + retry או העברה לתור במרכז.

דוגמה לוגית:

```http
POST /internal/v1/notifications
Authorization: Bearer <SERVICE_TOKEN>
Content-Type: application/json

{
  "eventType": "THERAPIST_REGISTERED",
  "recipient": { "userId": "..." },
  "channels": ["email", "in_app"],
  "templateKey": "therapist_welcome",
  "data": { "displayName": "..." },
  "idempotencyKey": "therapist-reg:uuid-..."
}
```

### ב. מונחה אירועים (מומלץ כשהמערכת גדלה)

שירותי הדומיין **מפרסמים אירועים** (message queue / event bus: Redis Streams, RabbitMQ, SQS וכו'). worker של מרכז ההודעות מאזין, ממפה `eventType` → תבניות וערוצים, ושולח.

**יתרונות:** צימוד רופף, אותו אירוע יכול להזין גם הודעות וגם אנליטיקה.  
**חסרונות:** תשתית תור/ברוקר, ניטור dead-letter.

```mermaid
sequenceDiagram
  participant S as שירות דומיין
  participant B as Event Bus
  participant N as שירות הודעות

  S->>B: publish(SessionBooked)
  B->>N: consume
  N->>N: resolve templates + preferences
  N->>N: deliver channels
```

ניתן **לשלב**: אירועים לרוב הזרימות, ו־HTTP לנקודות ייחודיות.

---

## מודל נתונים (הצעה ראשונית)

| ישות | שדות לדוגמה | הערות |
|------|-------------|--------|
| `Notification` | `id`, `tenantId`, `recipientUserId`, `eventType`, `channels[]`, `status`, `title`, `body` או `templateKey`, `templateData`, `createdAt`, `sentAt`, `idempotencyKey` | `status`: `pending`, `sent`, `failed` |
| `UserNotificationPreference` (אופציונלי) | `userId`, `channel`, `optIn` | לצמצם ספאם ולעמוד ברגולציה |
| `DeliveryAttempt` (אופציונלי) | `notificationId`, `channel`, `providerResponse` | לדיבוג ולמדידות |

---

## אבטחה וגישה

- **אימות שירות־לשירות**: טוקן סודי לכל שירות, או mTLS, או רשת פרטית (VPC) שבה רק קונטיינרים מורשים נגישים.
- **אין** לחשוף את ה־API הפנימי לאינטרנט ציבורי בלי Gateway + הרשאות.
- **PII**: לא לשמור בלוגים תוכן רגיש מיותר; הצפנה במנוחה אם הנתונים רגישים במיוחד.
- **Idempotency**: שימוש ב־`idempotencyKey` כדי שלא יישלחו שתי הודעות זהות על אותו אירוע (למשל אחרי retry).

---

## שלבי הטמעה מומלצים

1. **MVP**: שירות עם DB + `POST /internal/v1/notifications` + מתאם אחד (למשל מייל או in-app בלבד).
2. **SDK**: חבילה עם בדיקות ודוגמה בשירות אחד (למשל `user`).
3. **תור + worker**: העברת שליחה לרקע, retries.
4. **אירועים**: חיבור ל־bus והזזת מיפוי לוגי למרכז.
5. **הרחבת ערוצים**: WhatsApp, Push — כמתאמים נפרדים מאותו ליבה.

---

## קשר לריפו הנוכחי

במונורפו `mentalica-ai` קיימים שירותים נפרדים (למשל `server/user`, `server/therapist`, `server/WhatsApp_group`). כל אחד מהם יוכל:

1. לייבא את **ספריית הלקוח** המשותפת.
2. לקרוא ל־**שירות ההודעות** (או לפרסם אירוע) **אחרי** לוגיקה עסקית מוצלחת — לא במקום טיפול שגיאות קריטי.

כאשר שירות ההודעות יווסד בתיקייה (למשל `server/notification`), כדאי לקשר ממסמך זה ל־`README` הראשי של השירות ולקובץ `.env.example` עם משתני `NOTIFICATION_HUB_URL`, `NOTIFICATION_SERVICE_TOKEN`.

---

## סיכום

| שאלה | תשובה קצרה |
|------|-------------|
| האם צריך רק סרבר? | סרבר מרכזי + לרוב DB + (לעיתים) תור; **וספריית לקוח** לנוחות ואחידות. |
| איך מתממשקים? | בעיקר **HTTP פנימי** ו/או **אירועים** דרך ה־SDK. |
| מי רואה את ההודעות? | אפליקציות דרך API ציבורי/מאובטח של מרכז ההודעות או BFF שמאגיר נתונים מהמרכז. |

מסמך זה נשאר יציב גם לפני יישום; עם הופעת הקוד, יש לעדכן כאן נתיבים מדויקים, גרסאות API ודוגמאות מקומיות מהפרויקט.
