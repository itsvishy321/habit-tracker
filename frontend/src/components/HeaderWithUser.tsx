'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { api } from '@/lib/api';
import UserProfileModal from './UserProfileModal';

function UserIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  );
}

export default function HeaderWithUser() {
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchProfile = () => {
    api
      .getProfile()
      .then((res) => setDisplayName(res.displayName))
      .catch(() => setDisplayName(null))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const name = displayName?.trim();
  const titleContent = name ? (
    <>
      <span className="header-name">{name}&apos;s</span> Habit Tracker
    </>
  ) : (
    'Habit Tracker'
  );

  return (
    <>
      <header className="header">
        <div className="header-top">
          <div>
            <h1>{titleContent}</h1>
            <p className="subtitle">Week view (Monday – Sunday)</p>
          </div>
          <div className="header-actions">
            <Link href="/habits/new" className="btn btn-primary">
              Add habit
            </Link>
            <Link href="/analytics" className="btn btn-secondary">
              Analytics
            </Link>
            <button
              type="button"
              className="btn btn-icon"
              onClick={() => setModalOpen(true)}
              aria-label="Set your name"
              title="Set your name"
            >
              <UserIcon />
            </button>
          </div>
        </div>
      </header>
      {modalOpen && (
        <UserProfileModal
          initialDisplayName={displayName}
          onClose={() => setModalOpen(false)}
          onSaved={(name) => {
            setDisplayName(name);
            setModalOpen(false);
          }}
        />
      )}
    </>
  );
}
