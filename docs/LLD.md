# Low-Level Design (LLD) – Habit Tracker

## 1. Domain model (entities)

- **Habit**
  - `id` (Long, PK)
  - `name` (String, not null)
  - `createdAt` (Instant)
  - No `userId` (single user).

- **Completion**
  - `id` (Long, PK)
  - `habit` (ManyToOne → Habit)
  - `date` (LocalDate)
  - `completedAt` (Instant)
  - Unique constraint: `(habit_id, date)`.

## 2. API contract

Base path: `/api`. All JSON.

### Habits

| Method | Path | Request | Response |
|--------|------|---------|----------|
| GET | /habits | - | `HabitResponse[]` |
| GET | /habits/{id} | - | `HabitResponse` |
| POST | /habits | `HabitRequest { name }` | 201 `HabitResponse` |
| PUT | /habits/{id} | `HabitRequest { name }` | `HabitResponse` |
| DELETE | /habits/{id} | - | 204 |

### Completions

| Method | Path | Request | Response |
|--------|------|---------|----------|
| GET | /habits/{habitId}/completions?from=&to= | - | `CompletionResponse[]` |
| PUT | /habits/{habitId}/completions/{date} | - | `ToggleCompletionResponse { completed, completion }` |
| DELETE | /habits/{habitId}/completions/{date} | - | 204 |

### Week view

| Method | Path | Response |
|--------|------|----------|
| GET | /week/current | `WeekViewResponse` |
| GET | /week?monday=YYYY-MM-DD | `WeekViewResponse` |

`WeekViewResponse`: `{ monday, habits: HabitResponse[], completedDates: { [habitId]: date[] } }`.

### Analytics

| Method | Path | Response |
|--------|------|----------|
| GET | /analytics?period=week\|month\|year&from=&to= | `AnalyticsResponse` |

`AnalyticsResponse`: `period`, `from`, `to`, `totalHabits`, `totalCompletions`, `completionRate`, `habitMetrics[]`, `timeSeries[]` (label, count).

## 3. Database schema

- **habits**: `id` (bigserial PK), `name` (varchar 255), `created_at` (timestamptz).
- **completions**: `id` (bigserial PK), `habit_id` (FK → habits, ON DELETE CASCADE), `date` (date), `completed_at` (timestamptz), UNIQUE(habit_id, date).
- Indexes: `completions(habit_id, date)`, `completions(date)`.

Migrations: Flyway under `backend/src/main/resources/db/migration/` (e.g. `V1__create_habits_and_completions.sql`).

## 4. Key flows

- **Check habit for a day**: Frontend calls `PUT /api/habits/{id}/completions/{date}`. Backend toggles `Completion` (create or delete). Returns `{ completed, completion }`. Frontend refetches week view.
- **Load week view**: `GET /api/week/current` → backend computes Monday of current week, loads habits and completions in [monday, monday+6], builds `completedDates` map, returns DTO.
- **Rename/delete habit**: User clicks habit name → modal opens. Rename: `PUT /api/habits/{id}` with `{ name }`. Delete: `DELETE /api/habits/{id}` (with confirm step in UI). Modal closes; week view refetches.
- **Load analytics**: `GET /api/analytics?period=week|month|year` → backend resolves from/to, returns metrics and time-series. Frontend renders Chart.js bar, line, and doughnut.

## 5. Frontend structure

- **Pages**: `app/page.tsx` (home: header, WeekView, QuoteOfTheDay), `app/habits/new/page.tsx`, `app/analytics/page.tsx`.
- **Components**: `WeekView` (week table, prev/next, checkboxes, habit name → open modal), `HabitManageModal` (rename, delete, cancel), `QuoteOfTheDay` (fetches API-Ninjas quote, displays in italics).
- **Lib**: `api.ts` – typed fetch helpers for backend and env for `NEXT_PUBLIC_API_URL`.
- **Styling**: `globals.css` – theme variables, layout, buttons, table, modal, charts. Fonts: Forum + Roboto Serif via `next/font/google` in `layout.tsx`.

## 6. Backend package layout

- `controller`: HabitController, CompletionController, WeekController, AnalyticsController.
- `service`: HabitService, CompletionService, WeekService, AnalyticsService.
- `repository`: HabitRepository, CompletionRepository (Spring Data JPA).
- `entity`: Habit, Completion.
- `dto`: Request/response DTOs; no entities exposed.
- `exception`: GlobalExceptionHandler (@ControllerAdvice), ResourceNotFoundException.
- `config`: WebConfig (CORS for frontend origin).
