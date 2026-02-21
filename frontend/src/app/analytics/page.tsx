'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import { api, type AnalyticsResponse } from '@/lib/api';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

const PERIODS = [
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
  { value: 'year', label: 'This year' },
];

/* Theme: browns and cream only; peach reserved for UI hovers */
const CHART_COLORS = [
  'rgba(108, 78, 49, 0.85)',
  'rgba(96, 63, 38, 0.85)',
  'rgba(108, 78, 49, 0.6)',
  'rgba(96, 63, 38, 0.6)',
  'rgba(108, 78, 49, 0.45)',
  'rgba(96, 63, 38, 0.45)',
  'rgba(108, 78, 49, 0.35)',
];

/** Format YYYY-MM-DD as "17 Feb 2025" */
function formatDateWithMonth(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Format date for chart label: "17 Feb" (day + short month) */
function formatChartLabel(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export default function AnalyticsPage() {
  const [period, setPeriod] = useState('week');
  const [data, setData] = useState<AnalyticsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api
      .getAnalytics(period)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [period]);

  if (error) return <main className="main"><p className="error-msg">Error: {error}</p></main>;
  if (loading && !data) return <main className="main"><p>Loading analytics…</p></main>;

  const timeSeriesLabels = data?.timeSeries?.map((p) =>
    /^\d{4}-\d{2}-\d{2}$/.test(p.label) ? formatChartLabel(p.label) : p.label
  ) ?? [];
  const timeSeriesValues = data?.timeSeries?.map((p) => p.count) ?? [];

  const barAndLineData = {
    labels: timeSeriesLabels,
    datasets: [
      {
        label: 'Completions',
        data: timeSeriesValues,
        backgroundColor: 'rgba(108, 78, 49, 0.5)',
        borderColor: 'rgb(108, 78, 49)',
        borderWidth: 1,
        fill: false,
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 },
      },
    },
  };

  const habitLabels = data?.habitMetrics?.map((m) => m.habitName) ?? [];
  const habitCompletions = data?.habitMetrics?.map((m) => m.completions) ?? [];
  const doughnutColors = habitLabels.map((_, i) => CHART_COLORS[i % CHART_COLORS.length]);

  const doughnutData = {
    labels: habitLabels,
    datasets: [
      {
        data: habitCompletions,
        backgroundColor: doughnutColors,
        borderColor: doughnutColors.map((c) => c.replace('0.8', '1')),
        borderWidth: 1,
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
      },
    },
  };

  const hasTimeSeries = timeSeriesLabels.length > 0;
  const hasHabitMetrics = habitLabels.length > 0;

  return (
    <main className="main">
      <Link href="/" className="back-link">← Back to week view</Link>
      <div className="analytics-page">
        <h2>Analytics</h2>
        <div className="filter-row">
          <label htmlFor="period">Period:</label>
          <select
            id="period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            {PERIODS.map((p) => (
              <option key={p.value} value={p.value}>{p.label}</option>
            ))}
          </select>
        </div>
        {data && (
          <>
            <div className="metrics-grid">
              <div className="metric-card">
                <div className="value">{data.totalHabits}</div>
                <div className="label">Habits</div>
              </div>
              <div className="metric-card">
                <div className="value">{data.totalCompletions}</div>
                <div className="label">Completions</div>
              </div>
              <div className="metric-card">
                <div className="value">{data.completionRate.toFixed(1)}%</div>
                <div className="label">Completion rate</div>
              </div>
              <div className="metric-card">
                <div className="value">{formatDateWithMonth(data.from)}</div>
                <div className="label">From</div>
              </div>
              <div className="metric-card">
                <div className="value">{formatDateWithMonth(data.to)}</div>
                <div className="label">To</div>
              </div>
            </div>

            {hasTimeSeries && (
              <>
                <div className="chart-section">
                  <h3 className="chart-title">Completions over time (Bar)</h3>
                  <div className="chart-container chart-container-bar">
                    <Bar
                      data={barAndLineData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: { display: false },
                        },
                        scales: {
                          y: {
                            beginAtZero: true,
                            ticks: { stepSize: 1 },
                          },
                        },
                      }}
                    />
                  </div>
                </div>

                <div className="chart-section">
                  <h3 className="chart-title">Completions over time (Line)</h3>
                  <div className="chart-container chart-container-line">
                    <Line
                      data={{
                        ...barAndLineData,
                        datasets: [{
                          ...barAndLineData.datasets[0],
                          backgroundColor: 'rgba(108, 78, 49, 0.08)',
                          fill: true,
                          tension: 0.3,
                        }],
                      }}
                      options={lineOptions}
                    />
                  </div>
                </div>
              </>
            )}

            {hasHabitMetrics && (
              <div className="chart-section">
                <h3 className="chart-title">Completions by habit (Doughnut)</h3>
                <div className="chart-container chart-container-doughnut">
                  <Doughnut data={doughnutData} options={doughnutOptions} />
                </div>
              </div>
            )}

            {data.habitMetrics && data.habitMetrics.length > 0 && (
              <div className="habit-metrics" style={{ marginTop: '1.5rem' }}>
                <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Per habit</h3>
                <table>
                  <thead>
                    <tr>
                      <th>Habit</th>
                      <th>Completions</th>
                      <th>Possible</th>
                      <th>Rate %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.habitMetrics.map((m) => (
                      <tr key={m.habitId}>
                        <td>{m.habitName}</td>
                        <td>{m.completions}</td>
                        <td>{m.possible}</td>
                        <td>{m.rate.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
