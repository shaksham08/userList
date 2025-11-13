import { useState, useEffect, useRef } from "react";

export function useFetch(fetchFunction, initialValue) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    // Cancel previous request if component re-renders
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    setLoading(true);
    setError(null);

    (async () => {
      try {
        const response = await fetchFunction();
        // Don't update state if request was cancelled
        if (!signal.aborted) {
          setData(response);
        }
      } catch (err) {
        // Don't update state if request was cancelled
        if (!signal.aborted) {
          setError(err?.message || "Failed to load data");
        }
      } finally {
        if (!signal.aborted) {
          setLoading(false);
        }
      }
    })();

    // Cleanup: abort request on unmount
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchFunction]);

  return { data, loading, error };
}
