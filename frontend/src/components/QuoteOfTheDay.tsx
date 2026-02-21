'use client';

import { useEffect, useState } from 'react';

const API_URL = 'https://api.api-ninjas.com/v2/quoteoftheday';
const API_KEY = process.env.NEXT_PUBLIC_API_NINJAS_KEY || '';

type QuoteItem = {
  quote: string;
  author?: string;
  work?: string;
  categories?: string[];
};

export default function QuoteOfTheDay() {
  const [quote, setQuote] = useState<QuoteItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!API_KEY) {
      setLoading(false);
      return;
    }
    fetch(API_URL, {
      headers: { 'X-Api-Key': API_KEY },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch quote');
        return res.json();
      })
      .then((data) => {
        const item = Array.isArray(data) ? data[0] : data;
        if (item?.quote) setQuote(item);
      })
      .catch(() => setQuote(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !quote) return null;

  return (
    <p className="quote-of-the-day">
      <em>&ldquo;{quote.quote}&rdquo;</em>
      {quote.author && <em> — {quote.author}</em>}
    </p>
  );
}
