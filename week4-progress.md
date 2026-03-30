# AI Bootcamp — Week 4 Progress

## Project: Multi-Room Live Chat Application

### Stack
- **Framework:** Astro 4 (SSR, Node adapter, standalone mode)
- **Real-time:** Server-Sent Events (SSE) with native browser `EventSource`
- **Database:** SQLite via `@libsql/client` (pure JS, no native compilation)
- **Styling:** Tailwind CSS + custom CSS variables
- **Sending:** Plain `fetch()` POST to server
- **Fonts:** Space Mono + DM Sans (Google Fonts)

---

### Features Built

#### Core Chat
- Nickname picker page (no passwords, letters/numbers/`_`/`-` only)
- Default **Lobby** room that always exists
- Create new rooms via sidebar modal
- Real-time messaging — messages appear instantly for all users via SSE
- Messages persisted to SQLite database
- Scroll up to load older messages (pagination)

#### Real-time Features
- **SSE event stream** per room — each connected browser holds an open `/api/rooms/[room]/events` connection
- **Online presence sidebar** — shows who's currently in the room, updates live
- **Typing indicators** — animated bouncing dots with sender's name, auto-clear after 3 seconds
- **System messages** — join/leave notifications in the chat
- **@mention notifications** — page title flashes 🔔 when your nickname is mentioned

#### UI/UX
- Dark/light mode — follows system `prefers-color-scheme` by default
- Manual theme toggle (sun/moon button, top right) — persists to `localStorage`
- Anti-flash script prevents wrong theme flickering on page load
- Mobile responsive layout (sidebars hide on small screens)
- Deterministic nickname colours (same person always gets the same colour)
- Message timestamps visible on hover
- Auto-scroll to latest message, pauses if you scroll up

---

### Architecture

#### Message Flow
```
User types → fetch() POST /api/rooms/[room]/messages
           → Server saves to SQLite
           → Server broadcasts via in-memory EventEmitter
           → All SSE connections for that room receive the event
           → Each browser's EventSource listener appends HTML to DOM
```

#### SSE Flow
```
Browser opens EventSource('/api/rooms/[room]/events')
→ Server registers listeners on EventEmitter
→ Server tracks presence (join/leave)
→ Server sends: message | presence | typing events
→ Browser handles each event type directly in JS
```

#### File Structure
```
src/
├── lib/
│   ├── db.ts          — SQLite via @libsql/client (async)
│   ├── emitter.ts     — In-memory EventEmitter for SSE broadcasts
│   ├── presence.ts    — Online users + typing timers per room
│   ├── render.ts      — Server-side HTML fragment rendering
│   └── theme.ts       — Shared CSS variables, anti-flash script, toggle button
└── pages/
    ├── index.astro                        — Nickname picker
    ├── rooms/
    │   ├── index.astro                    — Room list + create
    │   └── [room].astro                   — Main chat UI
    └── api/
        ├── nickname.ts                    — Sets cookie, redirects
        └── rooms/
            ├── index.ts                   — GET list / POST create room
            └── [room]/
                ├── events.ts              — SSE stream
                ├── messages.ts            — POST send message
                ├── typing.ts              — POST typing signal
                └── history.ts            — GET paginated history
```

---

### Key Problems Solved

| Problem | Cause | Fix |
|---|---|---|
| `better-sqlite3` wouldn't install | Network sandbox blocks Node.js header downloads for native compilation | Switched to `@libsql/client` (pure JS SQLite) |
| Messages not updating in real time | `htmx-ext-sse` library unreliable with Astro's Node adapter | Replaced with native `EventSource` API |
| Real-time still not working | tar file was being extracted *into* `chat-app/` creating a nested folder — old code was running | Extract tar from the **Week 4 folder**, not inside `chat-app/` |
| Double messages for sender | POST response appended message + SSE also broadcast it | POST returns plain 200, SSE delivers to everyone including sender |
| Typing dots not animating | Astro scopes `<style>` blocks — SSE-injected HTML doesn't get scoping attributes | `@keyframes` in `<style is:global>`, dot styles fully inline |
| Mobile nickname rejection | `autocapitalize="off"` is not a valid HTML value on iOS | Changed to `autocapitalize="none"`, server now strips invalid chars instead of rejecting |

---

### Running the App

```bash
# Development
npm run dev

# Production
npm run build
npm start

# Accessible on local network (same WiFi)
HOST=0.0.0.0 npm start
# Then visit http://[your-mac-ip]:4321 on other devices
# Find your IP with: ipconfig getifaddr en0
```

---

### To Do / Next Steps
- [ ] Fix mobile access through Sophos firewall (or use **ngrok** as a workaround)
- [ ] Deploy to a public host (Vercel, Railway, Fly.io)
- [ ] Add user authentication (passwords or OAuth)
- [ ] Private/direct messages
- [ ] Message reactions
- [ ] File/image sharing
- [ ] Persistent presence across server restarts (Redis)
