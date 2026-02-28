## Music Streaming Frontend (React + Tailwind)

- React + Vite + Tailwind CSS
- Dark Spotify-inspired UI
- Role-based auth (User / Artist)
- Global bottom music player (Context API)
- Axios API client pointing to your existing backend (`/api/auth`, `/api/music`)
- React Router v6 protected routes

### Setup

```bash
cd frontend
npm install
npm run dev
```

Backend base URL is configured via:

```bash
# .env in frontend
VITE_API_URL=http://localhost:3000/api
```

Auth endpoints used:

- `POST /api/auth/register` – body: `{ username, email, password, role }`
- `POST /api/auth/login` – body: `{ username, password }` **or** `{ email, password }`
- `POST /api/auth/logout`

Music endpoints used:

- `POST /api/music/upload` – multipart form-data: `title`, `music` (audio file)
- `GET /api/music/albums` – list albums/music items for browsing

Adjust the pages in `src/pages` to hook more screens directly to your backend as you extend it.

