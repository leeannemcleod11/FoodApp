import { useEffect, useRef, useState } from "react";

export function useLocalStorage(key, initial, parse) {
  const [state, setState] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw == null) {
        return typeof initial === "function" ? initial() : initial;
      }
      const parsed = JSON.parse(raw);
      if (parse) return parse(parsed);
      return parsed;
    } catch {
      return typeof initial === "function" ? initial() : initial;
    }
  });

  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
    }
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {
      // ignore quota / disabled storage
    }
  }, [key, state]);

  return [state, setState];
}
