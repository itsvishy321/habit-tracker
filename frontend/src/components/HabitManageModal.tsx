'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

type Habit = { id: number; name: string };

type Props = {
  habit: Habit | null;
  onClose: () => void;
  onSaved: () => void;
};

export default function HabitManageModal({ habit, onClose, onSaved }: Props) {
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (habit) {
      setName(habit.name);
      setError(null);
      setConfirmDelete(false);
    }
  }, [habit]);

  if (!habit) return null;

  const handleRename = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || trimmed === habit.name) {
      onClose();
      return;
    }
    setSaving(true);
    setError(null);
    api
      .updateHabit(habit.id, trimmed)
      .then(() => {
        onSaved();
        onClose();
      })
      .catch((e) => {
        setError(e.message);
        setSaving(false);
      });
  };

  const handleDelete = () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    setDeleting(true);
    setError(null);
    api
      .deleteHabit(habit.id)
      .then(() => {
        onSaved();
        onClose();
      })
      .catch((e) => {
        setError(e.message);
        setDeleting(false);
      });
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="habit-modal-title">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="habit-modal-title" className="modal-title">Manage habit</h2>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <form onSubmit={handleRename}>
          {error && <p className="error-msg">{error}</p>}
          <label htmlFor="habit-name">Name</label>
          <input
            id="habit-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={255}
            disabled={saving || deleting}
            autoFocus
          />
          <div className="modal-actions">
            <button type="submit" className="btn btn-primary" disabled={saving || deleting || !name.trim()}>
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
              disabled={saving}
            >
              {deleting ? 'Deleting…' : confirmDelete ? 'Confirm delete' : 'Delete'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving || deleting}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
