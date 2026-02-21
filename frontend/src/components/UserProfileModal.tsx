'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';

type Props = {
  onClose: () => void;
  onSaved: (displayName: string | null) => void;
  initialDisplayName: string | null;
};

export default function UserProfileModal({
  onClose,
  onSaved,
  initialDisplayName,
}: Props) {
  const [name, setName] = useState(initialDisplayName ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setName(initialDisplayName ?? '');
  }, [initialDisplayName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim() || null;
    setSaving(true);
    setError(null);
    api
      .updateProfile(trimmed)
      .then((res) => {
        onSaved(res.displayName);
        onClose();
      })
      .catch((e) => {
        setError(e.message);
        setSaving(false);
      });
  };

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-profile-modal-title"
    >
      <div className="modal-content modal-content--narrow" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="user-profile-modal-title" className="modal-title">
            User Profile
          </h2>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {error && <p className="error-msg">{error}</p>}
          <label htmlFor="user-display-name">Display name</label>
          <input
            id="user-display-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Alex"
            maxLength={255}
            autoFocus
            disabled={saving}
          />
          <div className="form-actions">
            <button type="submit" disabled={saving}>
              {saving ? 'Saving…' : 'Save'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
