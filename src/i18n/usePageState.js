import { useState } from 'react';

// Reflect page selections in the query string so language switching and reloads retain them.
export function usePageState(key, initial, allowed) {
  const [value, setValue] = useState(() => {
    const saved = new URLSearchParams(window.location.search).get(key);
    return allowed.includes(saved) ? saved : initial;
  });
  const update = (next) => {
    const url = new URL(window.location.href);
    if (next === initial) url.searchParams.delete(key);
    else url.searchParams.set(key, next);
    window.history.replaceState(null, '', url);
    setValue(next);
    window.dispatchEvent(new Event('page-state-change'));
  };
  return [value, update];
}
