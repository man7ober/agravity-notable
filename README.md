# Notable

A rich-text note-taking web app with authentication and public note sharing.

![App Preview](app-preview.png)

## Tech Stack

- **Framework:** Next.js (App Router) & TypeScript
- **Runtime & Database:** Bun + SQLite
- **Editor:** TipTap
- **Auth:** Better Auth
- **Styling:** Tailwind CSS

## Getting Started

1. Install dependencies:

   ```bash
   bun install
   ```

2. Initialize the SQLite database:

   ```bash
   bun run db:init
   ```

3. Start the development server:

   ```bash
   bun run dev
   ```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Docker

### Run with Docker

1. Build the image:

   ```bash
   docker build -t notable .
   ```

2. Run the container with a persistent volume for the SQLite database:

   ```bash
   docker run -d \
     --name notable \
     -p 3000:3000 \
     -v notable_data:/app/data \
     -e BETTER_AUTH_SECRET="your-secret-at-least-32-characters" \
     -e BETTER_AUTH_URL="http://localhost:3000" \
     notable
   ```

### Run with Docker Compose

1. Build and start the service:

   ```bash
   docker compose up -d --build
   ```

2. Stop the service (keeps the `notable_data` volume):

   ```bash
   docker compose down
   ```

   To also remove the persisted database volume:

   ```bash
   docker compose down -v
   ```

#### Environment Variables

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | Host port mapped to the container |
| `DATABASE_PATH` | `/app/data/app.db` | SQLite database file path inside the container |
| `BETTER_AUTH_SECRET` | `notable-dev-secret-change-in-production-32chars` | Secret used by Better Auth (change in production) |
| `BETTER_AUTH_URL` | `http://localhost:3000` | Server base URL for Better Auth |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Public app URL |

## Scripts

- `bun run dev` — Start the development server
- `bun run build` — Build for production
- `bun run start` — Start the production server
- `bun run lint` — Run ESLint
- `bun run db:init` — Initialize the SQLite database
