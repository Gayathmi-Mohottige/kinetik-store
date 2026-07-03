"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type WishlistContextValue = {
  slugs: string[];
  has: (slug: string) => boolean;
  toggle: (slug: string) => void;
  count: number;
};

const STORAGE_KEY = "kinetik-wishlist";

const WishlistContext = createContext<WishlistContextValue | null>(null);

const EMPTY_WISHLIST: WishlistContextValue = {
  slugs: [],
  has: () => false,
  toggle: () => {},
  count: 0,
};

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage post-mount to avoid an SSR/client markup mismatch
      if (raw) setSlugs(JSON.parse(raw));
    } catch {
      // ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs));
  }, [slugs, hydrated]);

  function has(slug: string) {
    return slugs.includes(slug);
  }

  function toggle(slug: string) {
    setSlugs((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
  }

  const count = useMemo(() => slugs.length, [slugs]);

  return (
    <WishlistContext.Provider value={{ slugs, has, toggle, count }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  return ctx ?? EMPTY_WISHLIST;
}
