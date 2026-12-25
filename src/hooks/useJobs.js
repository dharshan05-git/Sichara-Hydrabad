import { useEffect, useState } from 'react';

const API_BASE = import.meta.env.VITE_API_URL || '';

/**
 * Fetches live published jobs from the backend (/api/jobs — Google Sheets, Notion, or Airtable).
 * Starts empty while loading so stale local placeholder roles never flash on page refresh.
 */
export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [source, setSource] = useState('google-sheets');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadJobs() {
      try {
        const res = await fetch(`${API_BASE}/api/jobs`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (active && data?.ok && Array.isArray(data.jobs)) {
          setJobs(data.jobs);
          setSource(data.source || 'google-sheets');
        }
      } catch {
        // Keep empty list when backend is unreachable
      } finally {
        if (active) setLoading(false);
      }
    }

    loadJobs();
    return () => {
      active = false;
    };
  }, []);

  return { jobs, source, loading };
}
