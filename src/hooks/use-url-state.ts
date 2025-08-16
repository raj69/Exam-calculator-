'use client'
import { useSearchParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';

export function useUrlState<T>(
  key: string, 
  defaultValue: T,
  serialize = JSON.stringify,
  deserialize = JSON.parse
) {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Get initial value from URL or use default
  const getInitialValue = (): T => {
    try {
      const param = searchParams.get(key);
      return param ? deserialize(param) : defaultValue;
    } catch {
      return defaultValue;
    }
  };

  const [state, setState] = useState<T>(getInitialValue);

  // Update URL when state changes
  const updateState = useCallback((newValue: T | ((prev: T) => T)) => {
    const nextValue = typeof newValue === 'function' 
      ? (newValue as (prev: T) => T)(state) 
      : newValue;
    
    setState(nextValue);

    // Update URL parameters
    const params = new URLSearchParams(window.location.search);
    
    if (nextValue === defaultValue) {
      params.delete(key);
    } else {
      params.set(key, serialize(nextValue));
    }

    const newUrl = `${window.location.pathname}${params.toString() ? '?' + params.toString() : ''}`;
    router.replace(newUrl, { scroll: false });
  }, [key, router, serialize, state, defaultValue]);

  // Sync with URL changes
  useEffect(() => {
    const newValue = getInitialValue();
    if (JSON.stringify(newValue) !== JSON.stringify(state)) {
      setState(newValue);
    }
  }, [searchParams]);

  return [state, updateState] as const;
}
