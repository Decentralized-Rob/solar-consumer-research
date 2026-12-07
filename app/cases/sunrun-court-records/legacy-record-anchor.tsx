"use client";

import { useEffect } from "react";

export function LegacyRecordAnchor({ ids, nextPage }: { ids: string[]; nextPage: string }) {
  useEffect(() => {
    // Old links put every record on page one. Keep those bookmarks working.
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
