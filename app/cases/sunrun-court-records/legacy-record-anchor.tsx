"use client";

import { useEffect } from "react";

export function LegacyRecordAnchor({ ids, nextPage }: { ids: string[]; nextPage: string }) {
  useEffect(() => {
    // New entries and changes in order can move a bookmarked record to either page.
    const follow = () => {
      const fragment = window.location.hash;
      if (ids.includes(fragment.slice(1))) window.location.replace(nextPage + fragment);
    };
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [ids, nextPage]);
  return null;
}
