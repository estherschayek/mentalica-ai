# WhatsApp_group chat server — post-login migration checklist

The app currently uses a **browser-generated `userId`** (`client/WhatsApp_group/lib/client-user-id.ts`) so messages have distinct senders before real auth exists. After login is implemented, replace that flow with **server-trusted user identity**.

## Remove (or stop relying on)

- [ ] **Client-only ID** — `client/WhatsApp_group/lib/client-user-id.ts` and `getClientUserId()` usage in `client/WhatsApp_group/app/page.tsx` (and any other callers).
- [ ] **`SendMessagePayload.userId` from the client** — do not accept raw `userId` from the request body for attribution once auth exists; treat body `userId` as untrusted and ignore/remove it server-side.
- [ ] **Optional cleanup** — remove the `mentalica-whatsapp-group-client-id` localStorage key from any docs or QA scripts.

## Add / change

### Server (`server/WhatsApp_group`)

- [ ] **Session or JWT** — validate the user on each HTTP route that creates or reads sensitive data (at least `POST /api/facilitator/messages`, `POST /api/facilitator/groups/:groupId/messages`, and any facilitator dashboard routes you lock down).
- [ ] **Derive `userId` from auth** — in `messages.controller.ts` (and related services), set `userId` from `req.user.id` (or equivalent) instead of `req.body.userId`.
- [ ] **Align with your user service** — same string id as the rest of Mentalica (e.g. therapist/user DB) so `resolveSenderName` and future “member list” stay consistent.
- [ ] **Socket.IO auth (recommended)** — use `io.use` middleware to verify a token/cookie and attach `socket.data.userId`; ignore client-emitted identity for anything security-sensitive. Optionally only `emit` to rooms the user is allowed to join.
- [ ] **Group membership checks** — before join/emit/post, verify the authenticated user belongs to `groupId` (when you have real groups in DB).

### Client (`client/WhatsApp_group`)

- [ ] **User context** — read the logged-in user from your auth provider (session cookie, context, or `NEXT_PUBLIC_*` only for non-secret hints if needed).
- [ ] **Send messages** — call `sendMessage` without sending a client-generated `userId`, or send only a placeholder if the type still requires it until you change the API contract.
- [ ] **Realtime filter** — replace `clientUserId` comparisons with the **real** user id from auth when deciding `isOwn` and when skipping duplicate `message:new` events.
- [ ] **Socket connection** — pass credentials (`auth: { token }` or `withCredentials: true`) so the server can identify the user; match whatever the chat server expects after you add Socket auth.

### Types / API contract

- [ ] **Shared types** — update `SendMessagePayload` in `server/WhatsApp_group/types.ts`: drop `userId` from the payload (or mark deprecated) once the server always sets sender from auth.
- [ ] **OpenAPI or inline docs** — document that sender identity comes from auth, not the body.

## Quick reference — files touched by the temporary approach

| Area | File |
|------|------|
| Random client id | `client/WhatsApp_group/lib/client-user-id.ts` |
| Uses id + socket | `client/WhatsApp_group/app/page.tsx` |
| Sends `userId` in body | `client/WhatsApp_group/lib/api.ts` (`sendMessage`) |
| Payload type | `server/WhatsApp_group/types.ts` (`SendMessagePayload`) |
| Persists `userId` | `server/WhatsApp_group/services/messages.service.ts` / `db.ts` (already stores `userId` on messages) |

After migration, message documents in MongoDB should still store your **canonical** user id; only the **source** of that id changes (auth vs client random).
