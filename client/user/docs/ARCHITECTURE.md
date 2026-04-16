# Mentalica Chatbot - Architecture Guide

> Use this document as context when working in Cursor.
> Add it to your `.cursorrules` or paste it into the chat for full-project awareness.

---

## 1. System Overview

```
┌─────────────────────────────────┐       ┌──────────────────────────────────┐
│   FRONTEND  (Next.js 16)        │       │   BACKEND  (Express + Socket.IO) │
│                                 │       │                                  │
│  app/page.tsx (chatbot UI)      │◄─────►│  server.ts (entry point)         │
│  lib/api.ts (REST calls)        │ REST  │  routes/auth.ts                  │
│  lib/socket.ts (WS client)      │◄─────►│  routes/chat.ts                  │
│  hooks/use-chat.ts              │  WS   │  routes/users.ts                 │
│  hooks/use-auth.ts              │       │  socket/handlers.ts              │
│  components/chat/*              │       │  models/index.ts (Mongoose)      │
│                                 │       │                                  │
└─────────────────────────────────┘       └────────────┬─────────────────────┘
                                                       │
                                                       ▼
                                          ┌──────────────────────┐
                                          │   MongoDB             │
                                          │                      │
                                          │  users               │
                                          │  groups              │
                                          │  chatsessions        │
                                          │  chatmessages        │
                                          └──────────────────────┘
```

---

## 2. Project Structure

### Frontend (Next.js - this project)

```
├── app/
│   ├── page.tsx              # Main chatbot page (client component)
│   ├── layout.tsx            # Root layout with fonts, metadata
│   └── globals.css           # Tailwind v4 + design tokens
│
├── components/chat/
│   ├── chatbot-header.tsx    # Top banner: user name, therapist, prev chats
│   ├── chatbot-messages.tsx  # Message list with timestamps
│   ├── chatbot-input.tsx     # Text input + send button
│   ├── chatbot-bottom-bar.tsx # "My Groups" button
│   ├── user-profile-dialog.tsx    # Popup: name, email, birth year, gender
│   ├── therapist-dropdown.tsx     # Dropdown: therapist name, email, status
│   ├── previous-chats-sheet.tsx   # Side panel: past sessions
│   ├── my-groups-sheet.tsx        # Side panel: groups with join dates
│   └── language-switcher.tsx      # 8-language switcher
│
├── hooks/
│   ├── use-chat.ts           # Chat session + message hook (WS + REST)
│   └── use-auth.ts           # Auth state management hook
│
├── lib/
│   ├── types.ts              # ⭐ SHARED TYPES (copy to backend)
│   ├── api.ts                # Frontend REST API client
│   ├── socket.ts             # Socket.IO client singleton
│   ├── i18n.ts               # Translations (8 languages, RTL support)
│   └── mock-data.ts          # Mock data (remove when backend is ready)
```

### Backend (Express - create as separate project or subfolder)

```
├── backend/
│   ├── server.ts             # Express + Socket.IO + MongoDB setup
│   ├── models/
│   │   └── index.ts          # Mongoose schemas (User, Group, etc.)
│   ├── routes/
│   │   ├── auth.ts           # Login, register, logout, me
│   │   ├── chat.ts           # Sessions, messages, end session
│   │   └── users.ts          # Groups, therapist lookup
│   └── socket/
│       └── handlers.ts       # WebSocket event handlers
```

---

## 3. Data Flow

### User sends a message

```
1. User types in ChatbotInput → calls sendMessage(text)
2. useChat hook:
   a. Adds user message to local state (optimistic)
   b. Sets isBotTyping = true
   c. IF WebSocket connected:
      → socket.emit("chat:send", { sessionId, text, locale })
   d. ELSE (REST fallback):
      → POST /api/chat/sessions/:id/messages
3. Backend receives message:
   a. Saves user message to MongoDB (ChatMessage collection)
   b. Runs AI moderation check
   c. Passes through CHAT ROUTER:
      - Input: distressType, ageGroup, gender, locale, history
      - Output: bot reply text + routing metadata
   d. Saves bot reply to MongoDB
   e. Emits "chat:reply" via Socket.IO (or returns in REST response)
4. Frontend receives reply:
   a. useChat hook adds bot message to state
   b. Sets isBotTyping = false
   c. ChatbotMessages component re-renders with new message
```

### Session lifecycle

```
Start:  socket.emit("chat:startSession") → creates ChatSession doc → emits welcome
Active: socket.emit("chat:send") ↔ "chat:reply" (repeating)
End:    socket.emit("chat:endSession") → sets endedAt → emits confirmation
Resume: fetchChatHistory(sessionId) via REST → loads previous messages
```

---

## 4. Chat Router (TODO - Core Business Logic)

The chat router is the brain of Mentalica. It selects the appropriate bot
personality/configuration based on user attributes.

### Input

```typescript
interface ChatRouterInput {
  userId: string
  distressType: string    // "anxiety" | "depression" | "grief" | "stress" | ...
  ageGroup: string        // "18-25" | "26-35" | "36-50" | "50+"
  gender: Gender          // "male" | "female" | "other"
  locale: Locale          // "en" | "he" | "de" | "es" | "it" | "fr" | "ar" | "ru"
  messageHistory: { role: "user" | "bot"; text: string }[]
  currentMessage: string
}
```

### Where to implement

- `backend/socket/handlers.ts` → line with `// TODO: CHAT ROUTER`
- `backend/routes/chat.ts` → REST fallback with same TODO marker

### Suggested approach

1. Create a `backend/chat-router/` directory
2. Define bot configs per distressType (system prompts, temperature, etc.)
3. Use an LLM API (OpenAI, Anthropic, etc.) for generation
4. Add safety guardrails on top of AI moderation

---

## 5. MongoDB Collections

### users
| Field         | Type       | Notes                                    |
|---------------|------------|------------------------------------------|
| _id           | ObjectId   | Auto-generated                           |
| name          | String     | Required                                 |
| email         | String     | Unique, lowercase                        |
| passwordHash  | String     | bcrypt (12 rounds)                       |
| role          | String     | "participant" / "facilitator" / "admin"  |
| locale        | String     | Default language preference              |
| yearOfBirth   | Number     | For age group routing                    |
| gender        | String     | "male" / "female" / "other"             |
| isOnline      | Boolean    | Updated on WS connect/disconnect         |
| groupIds      | ObjectId[] | Refs to Group collection                 |

### groups
| Field          | Type       | Notes                                   |
|----------------|------------|-----------------------------------------|
| _id            | ObjectId   | Auto-generated                          |
| name           | String     | Display name                            |
| facilitatorId  | ObjectId   | Ref to User with role "facilitator"     |
| distressType   | String     | Matching criteria                       |
| ageGroup       | String     | Matching criteria                       |
| genderFilter   | String     | "male" / "female" / "other" / "all"    |
| memberIds      | ObjectId[] | Refs to User collection                 |

### chatsessions
| Field          | Type       | Notes                                   |
|----------------|------------|-----------------------------------------|
| _id            | ObjectId   | Auto-generated                          |
| userId         | ObjectId   | Ref to User                             |
| facilitatorId  | ObjectId   | Assigned therapist                      |
| distressType   | String     | Copied from routing decision            |
| locale         | String     | Session language                        |
| isActive       | Boolean    | False when ended                        |
| startedAt      | Date       | Session start                           |
| endedAt        | Date       | Null while active                       |
| messageCount   | Number     | Running count                           |

### chatmessages
| Field      | Type     | Notes                              |
|------------|----------|------------------------------------|
| _id        | ObjectId | Auto-generated                     |
| sessionId  | ObjectId | Ref to ChatSession (indexed)       |
| userId     | ObjectId | Who this message belongs to        |
| role       | String   | "user" / "bot"                     |
| text       | String   | Message content                    |
| locale     | String   | Language of this message            |
| timestamp  | Date     | When sent/generated                |

---

## 6. API Endpoints Reference

### Auth
| Method | Path                | Body                                         | Response               |
|--------|---------------------|----------------------------------------------|------------------------|
| POST   | /api/auth/register  | { name, email, password, yearOfBirth, gender, locale } | { user, tokens } |
| POST   | /api/auth/login     | { email, password }                          | { user, tokens }       |
| POST   | /api/auth/logout    | —                                            | null                   |
| GET    | /api/auth/me        | — (cookie auth)                              | UserPublic             |

### Chat
| Method | Path                                 | Body                      | Response               |
|--------|--------------------------------------|---------------------------|------------------------|
| POST   | /api/chat/sessions                   | { distressType, locale }  | ChatSession            |
| GET    | /api/chat/sessions                   | —                         | ChatSessionSummary[]   |
| GET    | /api/chat/sessions/:id/messages      | —                         | ChatMessageClient[]    |
| POST   | /api/chat/sessions/:id/messages      | { text, locale }          | ChatMessageClient      |
| PATCH  | /api/chat/sessions/:id/end           | —                         | null                   |

### Users
| Method | Path                     | Response            |
|--------|--------------------------|---------------------|
| GET    | /api/users/me/groups     | UserGroupEntry[]    |
| GET    | /api/users/me/therapist  | TherapistPublic     |

---

## 7. WebSocket Events Reference

### Client → Server
| Event               | Payload                                    | Description           |
|---------------------|--------------------------------------------|-----------------------|
| chat:startSession   | { distressType, locale }                   | Start new session     |
| chat:send           | { sessionId, text, locale }                | Send user message     |
| chat:typing         | { sessionId, isTyping }                    | Typing indicator      |
| chat:endSession     | { sessionId }                              | End session           |

### Server → Client
| Event               | Payload                                    | Description           |
|---------------------|--------------------------------------------|-----------------------|
| chat:sessionStarted | { session, welcomeMessage }                | Session created       |
| chat:reply          | { sessionId, message }                     | Bot response          |
| chat:botTyping      | { sessionId, isTyping }                    | Bot typing indicator  |
| chat:sessionEnded   | { sessionId }                              | Session ended         |
| chat:error          | { sessionId?, code, message }              | Error notification    |
| chat:moderation     | { sessionId, messageId, result }           | Safety flag           |

---

## 8. Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_SOCKET_URL=http://localhost:4000
```

### Chatbot API (`server/chatbot`, copy from `.env.example`)
```
PORT=4000
DATABASE_URL=postgresql://user:password@localhost:5432/mentalica_chatbot
MONGODB_URI=mongodb://localhost:27017/mentalica_chat
JWT_SECRET=your-secret-key-change-in-production
CLIENT_URL=http://localhost:3000
```

---

## 9. Getting Started with Cursor

### Step 1: Set up PostgreSQL and MongoDB
```bash
# PostgreSQL (users & groups) — e.g. Docker:
docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=mentalica_chatbot postgres:16

# MongoDB (chat sessions & messages):
docker run -d -p 27017:27017 --name mentalica-mongo mongo:7
```

### Step 2: Chatbot API (`server/chatbot`)
```bash
cd server/chatbot
cp .env.example .env
# Set DATABASE_URL, then:
npx prisma migrate deploy
npm run dev
```

### Step 3: Run both servers
```bash
# Terminal 1 — from client/chatbot
npm run dev

# Terminal 2 — from server/chatbot
npm run dev
```

### Step 4: What to implement in Cursor
Search for `TODO` across `server/chatbot/src`. Priority order:

1. **Chat Router** (`server/chatbot/src/socket/handlers.ts`, `server/chatbot/src/routes/chat.ts`)
   - This is the core business logic
   - Select bot personality based on distressType + ageGroup + gender
   - Integrate with LLM API for generating responses

2. **AI Moderation** (e.g. `server/chatbot/src/middleware/moderation.ts`)
   - Check user messages for crisis language, self-harm indicators
   - Trigger facilitator alerts when severity is high/critical

3. **Token Refresh** (`server/chatbot/src/routes/auth.ts`)
   - Implement refresh token rotation in GET /api/auth/me

4. **User-Group Join Dates** (`server/chatbot/src/routes/users.ts` / Prisma schema)
   - Track when each user joined each group (junction collection or embedded)

---

## 10. Frontend Integration Checklist

When the backend is ready, update `app/page.tsx`:

- [ ] Replace mock data with `useAuth()` hook for user data
- [ ] Replace mock therapist with `fetchTherapist()` API call
- [ ] Replace mock previous chats with `fetchPreviousChats()`
- [ ] Replace mock groups with `fetchUserGroups()`
- [ ] Replace simulated bot with `useChat()` hook (WebSocket)
- [ ] Add `connectSocket(token)` call after login
- [ ] Remove `lib/mock-data.ts` file

Each mock currently in `page.tsx` maps 1:1 to an API function in `lib/api.ts`
with documented endpoints ready for backend implementation.
