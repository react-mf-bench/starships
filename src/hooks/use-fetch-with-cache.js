import { useEffect, useState } from "react";
import { fetchWithCache } from "@react-mf/api";

// Shared data-access hook: every fetch in this app flows through here.
export function useFetchWithCache(url) {
  const [state, setState] = useState({
    loading: true,
    data: null,
    error: null,
  });

  useEffect(() => {
    setState({ loading: true, data: null, error: null });
    const subscription = fetchWithCache(url).subscribe(
      (data) => setState({ loading: false, data, error: null }),
      (error) => setState({ loading: false, data: null, error })
    );
    return () => subscription.unsubscribe();
  }, [url]);

  return state;
}
