const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export type HabitResponse = {
  id: number;
  name: string;
  createdAt: string;
};

export type WeekViewResponse = {
  monday: string;
  habits: HabitResponse[];
  completedDates: Record<string, string[]>;
};

export type ToggleCompletionResponse = {
  completed: boolean;
  completion: { id: number; habitId: number; date: string; completedAt: string } | null;
};

export type HabitMetricDto = {
  habitId: number;
  habitName: string;
  completions: number;
  possible: number;
  rate: number;
};

export type TimeSeriesPointDto = {
  label: string;
  count: number;
};

export type AnalyticsResponse = {
  period: string;
  from: string;
  to: string;
  totalHabits: number;
  totalCompletions: number;
  completionRate: number;
  habitMetrics: HabitMetricDto[];
  timeSeries: TimeSeriesPointDto[];
};

export type UserProfileResponse = {
  displayName: string | null;
};

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export const api = {
  getWeekCurrent: () => fetchApi<WeekViewResponse>('/api/week/current'),
  getWeek: (monday: string) => fetchApi<WeekViewResponse>(`/api/week?monday=${monday}`),
  getHabits: () => fetchApi<HabitResponse[]>('/api/habits'),
  createHabit: (name: string) =>
    fetchApi<HabitResponse>('/api/habits', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),
  updateHabit: (id: number, name: string) =>
    fetchApi<HabitResponse>(`/api/habits/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ name }),
    }),
  deleteHabit: (id: number) =>
    fetchApi<void>(`/api/habits/${id}`, { method: 'DELETE' }),
  toggleCompletion: (habitId: number, date: string) =>
    fetchApi<ToggleCompletionResponse>(
      `/api/habits/${habitId}/completions/${date}`,
      { method: 'PUT' }
    ),
  getAnalytics: (period: string, from?: string, to?: string) => {
    let path = `/api/analytics?period=${encodeURIComponent(period)}`;
    if (from) path += `&from=${from}`;
    if (to) path += `&to=${to}`;
    return fetchApi<AnalyticsResponse>(path);
  },
  getProfile: () => fetchApi<UserProfileResponse>('/api/user/profile'),
  updateProfile: (displayName: string | null) =>
    fetchApi<UserProfileResponse>('/api/user/profile', {
      method: 'PUT',
      body: JSON.stringify({ displayName: displayName?.trim() || null }),
    }),
};
