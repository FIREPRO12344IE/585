import { useEffect, useState, useCallback } from "react";

const FAV_KEY = "ianshammon:favourites";
const COMPARE_KEY = "ianshammon:compare";

function read(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function write(key: string, ids: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(ids));
  window.dispatchEvent(new StorageEvent("storage", { key }));
}

function useStored(key: string) {
  const [ids, setIds] = useState<string[]>([]);
  useEffect(() => {
    setIds(read(key));
    const onChange = (e: StorageEvent) => {
      if (e.key === key || e.key === null) setIds(read(key));
    };
    window.addEventListener("storage", onChange);
    return () => window.removeEventListener("storage", onChange);
  }, [key]);

  const toggle = useCallback(
    (id: string) => {
      const current = read(key);
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      write(key, next);
      setIds(next);
    },
    [key],
  );

  return { ids, toggle, has: (id: string) => ids.includes(id) };
}

export const useFavourites = () => useStored(FAV_KEY);
export const useCompare = () => useStored(COMPARE_KEY);
