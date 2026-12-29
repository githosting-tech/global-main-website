"use client";

import { useEffect, useState } from "react";

/**
 * Client-side hook that fetches once via a cached/deduplicated Axios service fetcher.
 * If initialData is supplied (e.g. from SSR or Context), no duplicate fetch is triggered.
 */
export function useApiData(fetcher, fallbackData, initialData = undefined) {
  const hasInitial = initialData !== undefined && initialData !== null;
  const [state, setState] = useState({
    data: hasInitial ? initialData : fallbackData,
    loading: !hasInitial,
    error: false,
  });

  useEffect(() => {
    if (hasInitial) return;

    let active = true;

    fetcher()
      .then((result) => {
        if (!active) return;
        setState({
          data: result ?? fallbackData,
          loading: false,
          error: false,
        });
      })
      .catch(() => {
        if (!active) return;
        setState({
          data: fallbackData,
          loading: false,
          error: true,
        });
      });

    return () => {
      active = false;
    };
    // fetcher and fallbackData are stable module-level references
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasInitial]);

  if (hasInitial) {
    return { data: initialData, loading: false, error: false };
  }

  return state;
}
