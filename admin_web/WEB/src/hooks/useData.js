import { useState, useEffect } from 'react';

/**
 * Generic async-data hook.
 * Calls `fetchFn` on mount (and when `deps` change), returns { data, loading, error }.
 *
 * Usage:
 *   const { data, loading, error } = useData(() => getDoctors());
 *   const { data, loading, error } = useData(() => getAppointments({ date }), [date]);
 */
export function useData(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchFn()
      .then((result) => {
        if (!cancelled) setData(result);
      })
      .catch((err) => {
        if (!cancelled) setError(err);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
