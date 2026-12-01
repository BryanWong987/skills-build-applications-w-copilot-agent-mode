import { useEffect, useState } from 'react';

type ApiResource<T> = {
  data: T | null;
  error: string | null;
  loading: boolean;
};

export function useApiResource<T>(load: () => Promise<T>): ApiResource<T> {
  const [resource, setResource] = useState<ApiResource<T>>({
    data: null,
    error: null,
    loading: true,
  });

  useEffect(() => {
    let active = true;
    setResource({ data: null, error: null, loading: true });

    load()
      .then((data) => {
        if (active) setResource({ data, error: null, loading: false });
      })
      .catch(() => {
        if (active) {
          setResource({
            data: null,
            error: 'Unable to load data. Please try again.',
            loading: false,
          });
        }
      });

    return () => {
      active = false;
    };
  }, [load]);

  return resource;
}
