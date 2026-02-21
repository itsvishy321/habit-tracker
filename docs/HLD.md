# High-Level Design (HLD) – Habit Tracker

## 1. System context

The system is a single-user habit tracker with no authentication. Users manage habits and mark completions per day; the default view is a week grid (Monday–Sunday). Analytics (bar, line, doughnut charts) are available for week, month, and year. The home page shows a quote of the day from an external API.

```mermaid
flowchart LR
  subgraph client [Client]
    Browser[Browser]
  end
  subgraph server [Server]
    NextJS[Next.js Frontend]
    SpringBoot[Spring Boot API]
    Postgres[(PostgreSQL)]
  end
  Browser --> NextJS
  NextJS -->|REST HTTP| SpringBoot
  SpringBoot --> Postgres
```

## 2. Main components

| Component | Responsibility |
|----------|----------------|
| **Next.js frontend** | App Router: week view (habits × days, checkboxes, prev/next week); header with Add habit / Analytics buttons; habit name click opens manage modal (rename/delete); add-habit form; analytics page with period filter, metric cards, and Chart.js (bar, line, doughnut); quote of the day below the tracker. Calls backend REST API and API-Ninjas quote API (client-side). |
| **Spring Boot backend** | REST API: CRUD habits, toggle completions by date, week view (habits + completion matrix), analytics (metrics + time-series). Single user; no auth. |
| **PostgreSQL** | Persistence: `habits`, `completions`. Run via Docker for local dev and deployment. |

## 3. Data flow (summary)

- **Week view**: Frontend calls `GET /api/week/current` (or `?monday=YYYY-MM-DD`). Backend returns habits + `completedDates`. Frontend renders table; checkbox toggle calls `PUT /api/habits/{id}/completions/{date}`.
- **Add habit**: Form submits `POST /api/habits` with `{ "name": "..." }`; redirect to home.
- **Manage habit**: Click habit name → modal opens; rename via `PUT /api/habits/{id}`, delete via `DELETE /api/habits/{id}`; modal closes and week view refetches.
- **Analytics**: Frontend calls `GET /api/analytics?period=week|month|year`. Backend returns metrics and time-series. Frontend shows metric cards and Chart.js bar, line, and doughnut charts.
- **Quote of the day**: Frontend (client) calls API-Ninjas `GET /v2/quoteoftheday` with `X-Api-Key`; quote displayed in italics below the week table.

## 4. Week semantics

- **ISO week**: Week starts on **Monday** and ends on **Sunday**.
- **Current week**: Computed in the backend as the Monday of the week containing “today” (`LocalDate.now()`). No scheduled job; the view reflects the current ISO week when loaded.

## 5. UI and styling

- **Theme**: Minimalistic cream and brown palette (F8F4E1, FFDBB5 used sparingly for hovers, 6C4E31, 603F26). Primary font for titles: Forum; body/tables: Roboto Serif.
- **Key UI**: Custom-styled checkboxes (cream + light outline when unchecked); habit names are clickable and open the manage modal.

## 6. Deployment view

- **Local development**: `docker-compose up postgres -d`; run backend with `mvn spring-boot:run` and frontend with `npm run dev`.
- **Full stack in Docker**: `docker-compose up --build` runs PostgreSQL, Spring Boot, and Next.js. Frontend :3000, backend :8080, Postgres :5432.

See [README.md](../README.md) for run instructions.
