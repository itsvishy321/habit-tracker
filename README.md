# Habit Tracker

Full-stack habit tracker: Spring Boot backend, Next.js frontend, PostgreSQL. Single user, no authentication. Week view is Monday–Sunday (ISO week); add habits, click a habit name to rename or delete; analytics with bar, line, and doughnut charts (Chart.js); optional quote of the day on the home page.

## Screenshots

**Week view (Monday–Sunday)**

![Week view](assets/week-view.png)

**Analytics**

![Analytics](assets/analytics.png)

## Prerequisites

- Java 17+, Maven (for local backend run)
- Node.js 18+, npm (for local frontend run)
- Docker & Docker Compose (for local DB and full-stack run)

## Run with Docker (recommended)

From the project root:

```bash
docker-compose up --build
```

- **Frontend**: http://localhost:3000  
- **Backend API**: http://localhost:8080  
- **PostgreSQL**: localhost:5432 (user: `habitracker`, db: `habitracker`)

The frontend is built with `NEXT_PUBLIC_API_URL=http://localhost:8080` so the browser talks to the backend on your machine. Environment variables from `frontend/.env.local` (e.g. `NEXT_PUBLIC_API_NINJAS_KEY` for quote of the day) are used during the frontend image build and passed into the frontend container at run time—ensure that file exists before running `docker-compose up --build` if you use the quote feature.

## Run locally (dev)

1. **Start PostgreSQL** (from project root):

   ```bash
   docker-compose up postgres -d
   ```

2. **Backend**:

   ```bash
   cd backend && mvn spring-boot:run
   ```

   API: http://localhost:8080

3. **Frontend**:

   ```bash
   cd frontend && npm install && npm run dev
   ```

   Set `NEXT_PUBLIC_API_URL=http://localhost:8080` in `.env.local` if the API is on another host. App: http://localhost:3000

## Optional: Quote of the day

The home page can show a daily quote from [API-Ninjas](https://api-ninjas.com/). Add to `frontend/.env.local`:

```bash
NEXT_PUBLIC_API_NINJAS_KEY=your_api_key
```

See `frontend/.env.local.example` for a template. Without this key, the quote section is hidden.

## Run automatically when Windows starts

To have the app (Docker stack) start whenever you turn on your PC and be available at http://localhost:3000:

1. **Start Docker when you sign in**  
   - Open **Docker Desktop** → **Settings** (gear icon) → **General**.  
   - Turn on **Start Docker when you sign in**.  
   - Apply & Restart if needed.

2. **Start the stack once (with the new restart policy)**  
   From the project root in PowerShell or Command Prompt:

   ```bash
   docker-compose up -d --build
   ```

   The Compose file uses `restart: unless-stopped` for all services. After this, Docker will automatically start the postgres, backend, and frontend containers whenever Docker starts (e.g. after a reboot or when you log in).

3. **Result**  
   After each PC restart or login, wait for Docker Desktop to start, then open http://localhost:3000. The app should be running.

To stop the app from starting on boot, run `docker-compose down` in the project folder. To start it again on boot later, run `docker-compose up -d` again.

## Documentation

- [High-Level Design](docs/HLD.md)  
- [Low-Level Design](docs/LLD.md)  
- [Backend concepts](docs/backend-concepts/) – Spring Boot concepts used in this project
