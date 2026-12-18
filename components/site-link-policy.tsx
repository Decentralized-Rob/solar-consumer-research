"use client";

import { useEffect } from "react";
import { applyLinkPolicy, NEW_TAB_HINT_ID } from "../lib/link-policy.mjs";

export function SiteLinkPolicy() {
  useEffect(() => {
    const syncLink = (link: HTMLAnchorElement) => applyLinkPolicy(link, window.location.href);
    const syncTree = (root: Element) => {
      if (root instanceof HTMLAnchorElement) syncLink(root);
      root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(syncLink);
    };
    syncTree(document.body);

    // React route changes, filters and search results can insert or reuse links.
    const observer = new MutationObserver((records) => {
      const links = new Set<HTMLAnchorElement>();
      for (const record of records) {
        if (record.type === "attributes") {
          if (record.target instanceof HTMLAnchorElement) links.add(record.target);
          continue;
        }
        for (const node of record.addedNodes) {
          if (!(node instanceof Element)) continue;
          if (node instanceof HTMLAnchorElement) links.add(node);
          node.querySelectorAll<HTMLAnchorElement>("a[href]").forEach((link) => links.add(link));
        }
      }
      links.forEach(syncLink);
    });
    observer.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["href", "target", "rel", "download", "data-source-document", "aria-describedby"],
    });
    return () => observer.disconnect();
  }, []);

  return <span id={NEW_TAB_HINT_ID} hidden>Opens in a new tab.</span>;
}
