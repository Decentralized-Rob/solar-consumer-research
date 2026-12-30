"use client";

import { useEffect, useRef, useState } from "react";
import groups from "../content/solar-comparison.json";

type Item = (typeof groups)[number]["items"][number];

function BillLinks({ bill, refs }: { bill: string; refs: Item["filedRefs"] }) {
  return (
    <div className="solar-refs">
      {refs.map(({ lines, page }) => (
        <a
          key={lines}
          href={
            "https://malegislature.gov/Bills/194/" + bill + ".pdf#page=" + page
          }
        >
          {bill.replace("H", "H.")} · lines {lines}
        </a>
      ))}
    </div>
  );
}

function matches(item: Item, query: string) {
  const words = [
    item.id,
    item.question,
    item.change,
    item.filed,
    item.house,
    item.review,
  ]
    .join(" ")
    .toLowerCase();
  return query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .every((word) => words.includes(word));
}

export function SolarComparison() {
  const list = useRef<HTMLElement>(null);
  const [text, setText] = useState("");
  const [product, setProduct] = useState("");
  const [topic, setTopic] = useState("");
  function reset() {
    setText("");
    setProduct("");
    setTopic("");
  }

  useEffect(() => {
    const expand = Boolean(text.trim() || topic || product);
    const root = list.current;
    if (!root) return;
    // A new search can hide a linked answer. Clear its stale fragment so the
    // same link can be followed again without first visiting a different one.
    if (root.querySelector(".solar-item:target[hidden]")) {
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search,
      );
    }
    for (const group of root.querySelectorAll("details")) {
      group.open =
        (expand && !group.hidden) ||
        !!group.querySelector(".solar-item:target:not([hidden])");
    }
  }, [text, topic, product]);

  useEffect(() => {
    function follow() {
      if (!/^#item-\d{3}$/.test(location.hash)) return;
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      if (target.hidden) reset();
      const group = target.closest("details");
      if (group) group.open = true;
      requestAnimationFrame(() => {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      });
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  const results = groups.map((group) => ({
    ...group,
    rows: group.items.map((item) => ({
      item,
      show:
        (!topic || group.name === topic) &&
        (!product || item.products.includes(product)) &&
        matches(item, text),
    })),
  }));
  const count = results.reduce(
    (n, group) => n + group.rows.filter((row) => row.show).length,
    0,
  );

  return (
    <section id="compare" aria-labelledby="compare-heading" ref={list}>
      <h2 id="compare-heading">Explore the 95 comparisons</h2>
      <p>
        Choose a topic below or search for a term such as “warranty.” Each
        answer compares{" "}
        <a href="https://malegislature.gov/Bills/194/H450.pdf">
          H.450 as filed
        </a>{" "}
        with the House bill’s{" "}
        <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=38">
          Section 26, proposed Section 1M
        </a>{" "}
        and{" "}
        <a href="https://malegislature.gov/Bills/194/H5175.pdf#page=110">
          Sections 73–75
        </a>
        . The line numbers open the relevant pages of each bill.
      </p>
      <p>
        We grouped the questions into 11 topics. “Omitted” means we found no
        matching language in the House solar provisions. Other laws may still
        apply. The filters include agreements where coverage is uncertain. Our
        analysis follows each comparison.
      </p>
      <a
        className="solar-pdf"
        href="/research-files/MA-Solar-Contract-Comparison-2026-12-30.pdf"
        download="MA-Solar-Contract-Comparison-2026-12-30.pdf"
      >
        Download all 95 comparisons (PDF, December 30, 2026)
      </a>
      <div className="solar-filters">
        <label>
          Search all topics
          <input
            type="search"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Search by word or number"
          />
        </label>
        <label>
          Agreement
          <select
            value={product}
            onChange={(event) => setProduct(event.target.value)}
          >
            <option value="">All agreements</option>
            {["Purchase", "Lease", "PPA", "Community solar"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          Topic
          <select
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          >
            <option value="">All topics</option>
            {groups.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <div>
          <output aria-live="polite">
            {count
              ? count + " of 95 questions"
              : "No matches. Try a shorter search."}
          </output>
          <button type="button" onClick={reset}>
            Clear filters
          </button>
        </div>
      </div>
      {results.map(({ name, rows }) => (
        <details
          className="solar-group"
          key={name}
          hidden={!rows.some((row) => row.show)}
        >
          <summary>
            {name} <span>({rows.filter(({ show }) => show).length})</span>
          </summary>
          {rows.map(({ item, show }) => (
            <div
              className="solar-item"
              id={item.id}
              key={item.id}
              hidden={!show}
              tabIndex={-1}
            >
              <h3>
                <a href={"#" + item.id}>
                  {item.id.slice(-3)} · {item.question}
                </a>
              </h3>
              <div className="solar-pair">
                <div>
                  <b>H.450 · As filed</b>
                  <p>{item.filed}</p>
                  <BillLinks bill="H450" refs={item.filedRefs} />
                </div>
                <div>
                  <b>H.5175 · {item.change}</b>
                  <p>{item.house}</p>
                  <BillLinks bill="H5175" refs={item.houseRefs} />
                </div>
              </div>
              <p className="solar-note">
                <strong>Our analysis. </strong>
                {item.review}
              </p>
              <a className="solar-back" href="#compare">
                Back to filters ↑
              </a>
            </div>
          ))}
        </details>
      ))}
    </section>
  );
}
