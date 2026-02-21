'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export default function NewHabitPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Name is required');
      return;
    }
    setLoading(true);
    setError(null);
    api
      .createHabit(trimmed)
      .then(() => router.push('/'))
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  };

  return (
    <main className="main">
      <Link href="/" className="back-link">← Back to week view</Link>
      <div className="form-box">
        <h2>Add habit</h2>
        <form onSubmit={submit}>
          {error && <p className="error-msg">{error}</p>}
          <label htmlFor="name">Habit name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Morning run"
            maxLength={255}
            autoFocus
            disabled={loading}
          />
          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading ? 'Adding…' : 'Add habit'}
            </button>
            <Link href="/">Cancel</Link>
          </div>
        </form>
      </div>
    </main>
  );
}
