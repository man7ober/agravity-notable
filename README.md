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

## Scripts

- `bun run dev` — Start the development server
- `bun run build` — Build for production
- `bun run start` — Start the production server
- `bun run lint` — Run ESLint
- `bun run db:init` — Initialize the SQLite database
