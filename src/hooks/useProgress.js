import { useEffect, useState } from "react";
import { fetchProgress } from "../services/api";

export default function useProgress(userId) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetchProgress(userId);
        if (mounted) setData(res);
      } catch (err) {
        if (mounted) setError(err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    if (userId) load();
    return () => {
      mounted = false;
    };
  }, [userId]);

  return { data, loading, error };
}
