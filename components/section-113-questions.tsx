"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

// Keep the native disclosure and link available before React takes over.
const subscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function Questions({ children }: { children: ReactNode }) {
  const list = useRef<HTMLElement>(null);
  const [expanded, setExpanded] = useState(false);
  const ready = useHydrated();

  useEffect(() => {
    const root = list.current!;
    const groups = Array.from(root.querySelectorAll("details"));
    function followLink() {
      const target = groups.find((item) => "#" + item.id === location.hash);
      if (!target) return;
      target.open = true;
      target.querySelector("summary")?.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    }
    function sync() {
      setExpanded(groups.every((item) => item.open));
      if (
        groups.some((item) => !item.open && "#" + item.id === location.hash)
      ) {
        history.replaceState(
          history.state,
          "",
          location.pathname + location.search,
        );
      }
    }
    groups.forEach((item) => item.addEventListener("toggle", sync));
    window.addEventListener("hashchange", followLink);
    followLink();
    sync();

    return () => {
      groups.forEach((item) => item.removeEventListener("toggle", sync));
      window.removeEventListener("hashchange", followLink);
    };
  }, []);

  return (
    <section
      className="hub-questions"
      id="questions"
      aria-labelledby="question-heading"
      tabIndex={-1}
      ref={list}
    >
      <h2 id="question-heading">
        Nine questions for a Massachusetts solar review
      </h2>
      <p>
        The proposed working group would examine the entire residential solar
        market. We used the nine duties in{" "}
        <a href="https://malegislature.gov/Bills/194/S3166.pdf#page=166">
          Section 113(c)
        </a>{" "}
        to frame our own questions about Sunrun. Each section shows what the
        records establish and what the state could request to fill in the gaps.
      </p>
      {ready && (
        <div className="controls">
          <button
            type="button"
            onClick={() => {
              list.current?.querySelectorAll("details").forEach((item) => {
                item.open = !expanded;
              });
            }}
          >
            {expanded ? "Collapse all" : "Expand all"}
          </button>
        </div>
      )}
      {children}
    </section>
  );
}

export function Question({
  number,
  topic,
  question,
  children,
}: {
  number: number;
  topic: string;
  question: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  const [copy, setCopy] = useState("");
  const id = "area-" + number;
  const hash = "#" + id;
  const ready = useHydrated();

  useEffect(() => {
    if (copy !== "Link copied") return;
    const timer = setTimeout(() => setCopy(""), 3000);
    return () => clearTimeout(timer);
  }, [copy]);
  async function copyLink() {
    const url = new URL(hash, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      setCopy("Link copied");
    } catch {
      setCopy(url);
    }
  }
  return (
    <details
      id={id}
      ref={ref}
      className="review-area"
      onToggle={(event) => {
        if (!event.currentTarget.open) setCopy("");
      }}
    >
      <summary>
        <span className="topic">
          {number}. {topic}
        </span>
        <span className="ask">{question}</span>
        <span className="plus" aria-hidden="true" />
      </summary>
      <div className="area-body">
        {children}
        <div className="area-end">
          {ready ? (
            <button
              type="button"
              onClick={copyLink}
              aria-label={"Copy link to " + topic}
            >
              Copy link
            </button>
          ) : (
            <a href={hash}>Section link</a>
          )}
          {copy && (
            <span role="status" className="result">
              {copy === "Link copied" ? (
                copy
              ) : (
                <input
                  aria-label="Section link"
                  readOnly
                  value={copy}
                  onFocus={(event) => event.target.select()}
                />
              )}
            </span>
          )}
          {ready && (
            <button
              type="button"
              onClick={() => {
                if (!ref.current) return;
                ref.current.open = false;
                ref.current
                  .querySelector("summary")
                  ?.focus({ preventScroll: true });
                ref.current.scrollIntoView({ block: "start" });
              }}
            >
              Close section
            </button>
          )}
          <a href="#questions">All nine questions</a>
        </div>
      </div>
    </details>
  );
}
