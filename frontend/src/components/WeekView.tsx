'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api, type WeekViewResponse } from '@/lib/api';
import HabitManageModal from './HabitManageModal';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function getWeekDates(mondayStr: string): string[] {
  const m = new Date(mondayStr + 'T12:00:00');
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(m);
    d.setDate(d.getDate() + i);
    return d.toISOString().slice(0, 10);
  });
}

/** Format YYYY-MM-DD as "17 Feb" (day + short month name) */
function formatDateWithMonth(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

/** Format range e.g. "17 Feb – 23 Feb 2025" or "28 Dec 2024 – 3 Jan 2025" */
function formatWeekRange(fromStr: string, toStr: string): string {
  const from = new Date(fromStr + 'T12:00:00');
  const to = new Date(toStr + 'T12:00:00');
  const sameYear = from.getFullYear() === to.getFullYear();
  const fromFmt = from.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', ...(sameYear ? {} : { year: 'numeric' }) });
  const toFmt = to.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  return `${fromFmt} – ${toFmt}`;
}

export default function WeekView() {
  const [data, setData] = useState<WeekViewResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [monday, setMonday] = useState<string | null>(null);
  const [manageHabit, setManageHabit] = useState<{ id: number; name: string } | null>(null);

  const load = (mondayParam?: string) => {
    setLoading(true);
    setError(null);
    const promise = mondayParam
      ? api.getWeek(mondayParam)
      : api.getWeekCurrent();
    promise
      .then((res) => {
        setData(res);
        setMonday(res.monday);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const toggle = (habitId: number, date: string) => {
    if (!data) return;
    api
      .toggleCompletion(habitId, date)
      .then(() => load(monday ?? undefined))
      .catch((e) => setError(e.message));
  };

  const goPrev = () => {
    if (!monday) return;
    const d = new Date(monday + 'T12:00:00');
    d.setDate(d.getDate() - 7);
    const prevMonday = d.toISOString().slice(0, 10);
    load(prevMonday);
  };

  const goNext = () => {
    if (!monday) return;
    const d = new Date(monday + 'T12:00:00');
    d.setDate(d.getDate() + 7);
    const nextMonday = d.toISOString().slice(0, 10);
    load(nextMonday);
  };

  if (loading && !data) return <p>Loading week...</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;
  if (!data) return null;

  const weekDates = getWeekDates(data.monday);

  return (
    <div className="week-view">
      <nav className="nav-week">
        <button type="button" onClick={goPrev} aria-label="Previous week">
          ← Prev
        </button>
        <span className="week-range">
          {formatWeekRange(weekDates[0], weekDates[6])}
        </span>
        <button type="button" onClick={goNext} aria-label="Next week">
          Next →
        </button>
      </nav>
      <div className="table-wrap">
        <table className="week-table">
          <thead>
            <tr>
              <th className="habit-col">Habit</th>
              {DAY_LABELS.map((label, i) => (
                <th key={i}>{label}<br /><small>{formatDateWithMonth(weekDates[i])}</small></th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.habits.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty-state">
                  No habits yet. <Link href="/habits/new">Add a habit</Link> to get started.
                </td>
              </tr>
            ) : (
              data.habits.map((habit) => (
                <tr key={habit.id}>
                  <td className="habit-col">
                    <button
                      type="button"
                      className="habit-name-btn"
                      onClick={() => setManageHabit({ id: habit.id, name: habit.name })}
                    >
                      {habit.name}
                    </button>
                  </td>
                  {weekDates.map((date) => {
                    const completed =
                      (data.completedDates[String(habit.id)] || []).includes(date);
                    return (
                      <td key={date} className="cell-center">
                        <input
                          type="checkbox"
                          checked={completed}
                          onChange={() => toggle(habit.id, date)}
                          aria-label={`${habit.name} on ${date}`}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <HabitManageModal
        habit={manageHabit}
        onClose={() => setManageHabit(null)}
        onSaved={() => load(monday ?? undefined)}
      />
    </div>
  );
}
