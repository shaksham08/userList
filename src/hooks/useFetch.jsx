import { useState, useEffect } from "react";

export function useFetch(fetchFunction, initialValue) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const response = await fetchFunction();
        setData(response);
      } catch (err) {
        setError(err?.message || "Failed to load data");
      } finally {
        setLoading(false);
      }
    })();
  }, [fetchFunction]);

  return { data, loading, error };
}
